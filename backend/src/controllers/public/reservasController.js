const ReservasService = require('../../services/ReservasService');
const { Sesion } = require('../../models');

exports.crearReserva = async (req, res) => {
  try {
    const { sesion_id, participante, notas_participante } = req.body;
    
    // Validaciones básicas
    if (!sesion_id || !participante) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }
    
    if (!participante.nombre || !participante.email) {
      return res.status(400).json({ error: 'Nombre y email del participante son requeridos' });
    }
    
    const resultado = await ReservasService.crearReserva({
      sesion_id,
      participante,
      notas_participante
    });
    
    res.status(201).json({
      message: 'Reserva creada exitosamente',
      reserva: resultado.reserva,
      participante: resultado.participante,
      token: resultado.token,
      sesion: resultado.sesion,
      curso: resultado.curso
    });
    
  } catch (error) {
    console.error('Error al crear reserva:', error);
    res.status(400).json({ error: error.message });
  }
};

exports.obtenerDisponibilidad = async (req, res) => {
  try {
    const { id } = req.params;
    
    const sesion = await Sesion.findByPk(id, {
      attributes: ['id', 'curso_id', 'fecha_hora', 'cupo_maximo', 'cupo_reservado', 'ubicacion', 'activo']
    });
    
    if (!sesion) {
      return res.status(404).json({ error: 'Sesión no encontrada' });
    }
    
    res.json({
      ...sesion.toJSON(),
      cupo_disponible: sesion.cupo_maximo - sesion.cupo_reservado,
      disponible: sesion.cupo_reservado < sesion.cupo_maximo && sesion.activo
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.validarTokenCancelacion = async (req, res) => {
  try {
    const { token } = req.params;
    
    const TokenService = require('../../services/TokenService');
    const tokenRecord = await TokenService.validarToken(token);
    
    // Obtener datos de la reserva para mostrar
    const { Reserva, Sesion, Participante, Curso } = require('../../models');
    const reserva = await Reserva.findByPk(tokenRecord.reserva_id, {
      include: [
        { model: Participante, as: 'participante' },
        {
          model: Sesion,
          as: 'sesion',
          include: [{ model: Curso, as: 'curso' }]
        }
      ]
    });
    
    res.json({
      valid: true,
      reserva: {
        id: reserva.id,
        participante: reserva.participante.nombre,
        curso: reserva.sesion.curso.nombre,
        fecha_hora: reserva.sesion.fecha_hora,
        estado: reserva.estado
      }
    });
    
  } catch (error) {
    res.status(400).json({ valid: false, error: error.message });
  }
};

exports.cancelarReserva = async (req, res) => {
  try {
    const { token } = req.params;
    
    const resultado = await ReservasService.cancelarReserva(token);
    
    res.json({
      message: 'Reserva cancelada exitosamente',
      reserva: resultado.reserva
    });
    
  } catch (error) {
    console.error('Error al cancelar reserva:', error);
    res.status(400).json({ error: error.message });
  }
};