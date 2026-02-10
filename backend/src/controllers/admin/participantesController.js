const { Participante, Reserva, Sesion, Curso } = require('../../models');

exports.listarTodos = async (req, res) => {
  try {
    const participantes = await Participante.findAll({
      include: [{
        model: Reserva,
        as: 'reservas',
        include: [{
          model: Sesion,
          as: 'sesion',
          include: [{
            model: Curso,
            as: 'curso',
            attributes: ['nombre']
          }]
        }]
      }],
      order: [['created_at', 'DESC']]
    });
    
    res.json(participantes);
    
  } catch (error) {
    console.error('Error al listar participantes:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.obtener = async (req, res) => {
  try {
    const { id } = req.params;
    
    const participante = await Participante.findByPk(id, {
      include: [{
        model: Reserva,
        as: 'reservas',
        include: [{
          model: Sesion,
          as: 'sesion',
          include: [{
            model: Curso,
            as: 'curso',
            attributes: ['nombre']
          }]
        }],
        order: [['fecha_reserva', 'DESC']]
      }]
    });
    
    if (!participante) {
      return res.status(404).json({ error: 'Participante no encontrado' });
    }
    
    res.json(participante);
    
  } catch (error) {
    console.error('Error al obtener participante:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.listarReservas = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({
      include: [
        {
          model: Participante,
          as: 'participante',
          attributes: ['id', 'nombre', 'email', 'telefono']
        },
        {
          model: Sesion,
          as: 'sesion',
          include: [{
            model: Curso,
            as: 'curso',
            attributes: ['nombre']
          }],
          attributes: ['id', 'fecha_hora', 'ubicacion']
        }
      ],
      order: [['fecha_reserva', 'DESC']]
    });
    
    res.json(reservas);
    
  } catch (error) {
    console.error('Error al listar reservas:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.cancelarReservaAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    
    const reserva = await Reserva.findByPk(id, {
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
    
    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }
    
    if (reserva.estado === 'cancelada') {
      return res.status(400).json({ error: 'La reserva ya está cancelada' });
    }
    
    // Actualizar reserva
    reserva.estado = 'cancelada';
    reserva.fecha_cancelacion = new Date();
    await reserva.save();
    
    // Liberar cupo
    const sesion = await Sesion.findByPk(reserva.sesion_id);
    sesion.cupo_reservado -= 1;
    await sesion.save();
    
    // Enviar email de confirmación
    const EmailSimulator = require('../../services/simulators/EmailSimulator');
    await EmailSimulator.enviarConfirmacionCancelacion({
      participante: reserva.participante,
      curso: reserva.sesion.curso,
      sesion: reserva.sesion
    });
    
    res.json({
      message: 'Reserva cancelada exitosamente',
      reserva
    });
    
  } catch (error) {
    console.error('Error al cancelar reserva:', error);
    res.status(500).json({ error: error.message });
  }
};