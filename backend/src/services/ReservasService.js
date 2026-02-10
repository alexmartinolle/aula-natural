const { Reserva, Sesion, Participante, Curso } = require('../models');
const { sequelize } = require('../models');
const TokenService = require('./TokenService');
const EmailSimulator = require('./simulators/EmailSimulator');

class ReservasService {
  async crearReserva(datosReserva) {
    const { sesion_id, participante, notas_participante } = datosReserva;
    
    // 1. Obtener sesión
    const sesion = await Sesion.findByPk(sesion_id, {
      include: [{
        model: Curso,
        as: 'curso'
      }]
    });
    
    if (!sesion) {
      throw new Error('Sesión no encontrada');
    }
    
    if (!sesion.activo) {
      throw new Error('Sesión no disponible');
    }
    
    // 2. Verificar cupo disponible
    if (sesion.cupo_reservado >= sesion.cupo_maximo) {
      throw new Error('No hay cupo disponible');
    }
    
    // 3. Crear o encontrar participante (fuera de transacción)
    let participanteRecord = await Participante.findOne({
      where: { email: participante.email }
    });
    
    if (!participanteRecord) {
      participanteRecord = await Participante.create(participante);
    }
    
    // 4. Iniciar transacción para la reserva
    const transaction = await sequelize.transaction();
    
    try {
      // 5. Verificar reserva duplicada (solo confirmadas)
      const reservaExistente = await Reserva.findOne({
        where: {
          sesion_id,
          participante_id: participanteRecord.id,
          estado: 'confirmada'
        },
        transaction
      });
      
      if (reservaExistente) {
        throw new Error('Ya tienes una reserva para esta sesión');
      }
      
      // 6. Crear reserva
      const reserva = Reserva.build({
        sesion_id: parseInt(sesion_id),
        participante_id: parseInt(participanteRecord.id),
        estado: 'confirmada',
        notas_participante: notas_participante || null,
        fecha_reserva: new Date()
      });
      
      await reserva.save({ transaction });
      
      // 7. Incrementar cupo reservado
      sesion.cupo_reservado += 1;
      await sesion.save({ transaction });
      
      // 8. Generar token de cancelación (dentro de la transacción)
      // El token expira 1 hora antes del inicio del curso
      const fechaCurso = new Date(sesion.fecha_hora);
      const expiraEn = new Date(fechaCurso.getTime() - (60 * 60 * 1000)); // 1 hora antes
      
      const token = await TokenService.crearTokenCancelacion(reserva.id, expiraEn, transaction);
      
      // 9. Commit transacción
      await transaction.commit();
      
      // 10. Enviar email simulado (fuera de transacción)
      await EmailSimulator.enviarConfirmacionReserva({
        participante: participanteRecord,
        curso: sesion.curso,
        sesion,
        token
      });
      
      return {
        reserva,
        participante: participanteRecord,
        sesion,
        curso: sesion.curso,
        token
      };
      
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
  
  async cancelarReserva(token) {
    // 1. Validar token
    const tokenRecord = await TokenService.validarToken(token);
    
    // 2. Obtener datos de la reserva
    const reservaParaMostrar = await Reserva.findByPk(tokenRecord.reserva_id, {
      include: [
        {
          model: Participante,
          as: 'participante'
        },
        {
          model: Sesion,
          as: 'sesion',
          include: [{
            model: Curso,
            as: 'curso'
          }]
        }
      ]
    });
    
    if (!reservaParaMostrar) {
      throw new Error('Reserva no encontrada');
    }
    
    if (reservaParaMostrar.estado === 'cancelada') {
      throw new Error('La reserva ya está cancelada');
    }
    
    // 3. Operaciones secuenciales sin transacción (para SQLite)
    try {
      // Actualizar reserva
      await Reserva.update(
        { 
          estado: 'cancelada',
          fecha_cancelacion: new Date()
        },
        { 
          where: { id: tokenRecord.reserva_id }
        }
      );
      
      // Liberar cupo
      await Sesion.increment(
        { cupo_reservado: -1 },
        { 
          where: { id: reservaParaMostrar.sesion_id }
        }
      );
      
      // Marcar token como usado
      await TokenService.marcarComoUsado(token);
      
      return {
        reserva: {
          id: reservaParaMostrar.id,
          estado: 'cancelada',
          participante: reservaParaMostrar.participante.nombre,
          curso: reservaParaMostrar.sesion.curso.nombre,
          fecha_hora: reservaParaMostrar.sesion.fecha_hora
        }
      };
      
    } catch (error) {
      // Si hay error, intentar revertir manualmente
      try {
        await Reserva.update(
          { estado: 'confirmada', fecha_cancelacion: null },
          { where: { id: tokenRecord.reserva_id } }
        );
        await Sesion.increment(
          { cupo_reservado: 1 },
          { where: { id: reservaParaMostrar.sesion_id } }
        );
      } catch (revertError) {
        // Error al revertir, registrar pero no lanzar para evitar bucles
      }
      
      throw error;
    }
  }
  
  async verificarDisponibilidad(sesionId) {
    const sesion = await Sesion.findByPk(sesionId);
    
    if (!sesion) {
      throw new Error('Sesión no encontrada');
    }
    
    return {
      cupo_maximo: sesion.cupo_maximo,
      cupo_reservado: sesion.cupo_reservado,
      cupo_disponible: sesion.cupo_maximo - sesion.cupo_reservado,
      disponible: sesion.cupo_reservado < sesion.cupo_maximo && sesion.activo
    };
  }
}

module.exports = new ReservasService();