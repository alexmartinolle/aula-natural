const { Curso, Sesion } = require('../../models');
const { Op } = require('sequelize');

exports.listarCursosActivos = async (req, res) => {
  try {
    const cursos = await Curso.findAll({
      where: { activo: true },
      attributes: ['id', 'nombre', 'descripcion', 'duracion_minutos', 'precio', 'imagen_url'],
      order: [['nombre', 'ASC']]
    });
    
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerCurso = async (req, res) => {
  try {
    const { id } = req.params;
    
    const curso = await Curso.findByPk(id, {
      attributes: ['id', 'nombre', 'descripcion', 'duracion_minutos', 'precio', 'imagen_url']
    });
    
    if (!curso) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    
    res.json(curso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerSesionesCurso = async (req, res) => {
  try {
    const { id } = req.params;
    
    const sesiones = await Sesion.findAll({
      where: {
        curso_id: id,
        activo: true,
        fecha_hora: {
          [Op.gt]: new Date() // Solo sesiones futuras
        }
      },
      attributes: ['id', 'fecha_hora', 'cupo_maximo', 'cupo_reservado', 'ubicacion', 'notas'],
      order: [['fecha_hora', 'ASC']]
    });
    
    // Añadir cupo disponible
    const sesionesConDisponibilidad = sesiones.map(sesion => ({
      ...sesion.toJSON(),
      cupo_disponible: sesion.cupo_maximo - sesion.cupo_reservado,
      disponible: sesion.cupo_reservado < sesion.cupo_maximo
    }));
    
    res.json(sesionesConDisponibilidad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};