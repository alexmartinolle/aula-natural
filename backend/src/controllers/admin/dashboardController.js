const { Curso, Sesion, Reserva, Participante } = require('../../models');
const { Op } = require('sequelize');

exports.obtenerDashboard = async (req, res) => {
  try {
    // Cursos activos
    const cursosActivos = await Curso.count({ where: { activo: true } });
    
    // Próximas sesiones (próximos 30 días)
    const proximasSesiones = await Sesion.findAll({
      where: {
        activo: true,
        fecha_hora: {
          [Op.between]: [new Date(), new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)]
        }
      },
      include: [{
        model: Curso,
        as: 'curso',
        attributes: ['nombre']
      }],
      order: [['fecha_hora', 'ASC']],
      limit: 5
    });
    
    // Reservas recientes (últimos 7 días)
    const reservasRecientes = await Reserva.findAll({
      where: {
        fecha_reserva: {
          [Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        }
      },
      include: [
        {
          model: Participante,
          as: 'participante',
          attributes: ['nombre', 'email']
        },
        {
          model: Sesion,
          as: 'sesion',
          include: [{
            model: Curso,
            as: 'curso',
            attributes: ['nombre']
          }]
        }
      ],
      order: [['fecha_reserva', 'DESC']],
      limit: 10
    });
    
    // Total participantes
    const totalParticipantes = await Participante.count();
    
    // Reservas confirmadas totales
    const reservasConfirmadas = await Reserva.count({
      where: { estado: 'confirmada' }
    });
    
    res.json({
      stats: {
        cursosActivos,
        totalParticipantes,
        reservasConfirmadas
      },
      proximasSesiones,
      reservasRecientes
    });
    
  } catch (error) {
    console.error('Error al obtener dashboard:', error);
    res.status(500).json({ error: error.message });
  }
};