const { Curso, Sesion } = require('../../models');

exports.listarTodos = async (req, res) => {
  try {
    const cursos = await Curso.findAll({
      order: [['created_at', 'DESC']],
      include: [{
        model: Sesion,
        as: 'sesiones',
        attributes: ['id', 'fecha_hora', 'cupo_maximo', 'cupo_reservado']
      }]
    });
    
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtener = async (req, res) => {
  try {
    const { id } = req.params;
    
    const curso = await Curso.findByPk(id, {
      include: [{
        model: Sesion,
        as: 'sesiones',
        order: [['fecha_hora', 'ASC']]
      }]
    });
    
    if (!curso) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    
    res.json(curso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { nombre, descripcion, duracion_minutos, precio, imagen_url } = req.body;
    
    if (!nombre) {
      return res.status(400).json({ error: 'El nombre es requerido' });
    }
    
    const curso = await Curso.create({
      nombre,
      descripcion,
      instructor_id: req.user.id, // Del middleware de auth
      duracion_minutos,
      precio,
      imagen_url,
      activo: true
    });
    
    res.status(201).json({
      message: 'Curso creado exitosamente',
      curso
    });
    
  } catch (error) {
    console.error('Error al crear curso:', error);
    res.status(400).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, duracion_minutos, precio, imagen_url, activo } = req.body;
    
    const curso = await Curso.findByPk(id);
    
    if (!curso) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    
    await curso.update({
      nombre: nombre || curso.nombre,
      descripcion: descripcion !== undefined ? descripcion : curso.descripcion,
      duracion_minutos: duracion_minutos || curso.duracion_minutos,
      precio: precio !== undefined ? precio : curso.precio,
      imagen_url: imagen_url || curso.imagen_url,
      activo: activo !== undefined ? activo : curso.activo
    });
    
    res.json({
      message: 'Curso actualizado exitosamente',
      curso
    });
    
  } catch (error) {
    console.error('Error al actualizar curso:', error);
    res.status(400).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    
    const curso = await Curso.findByPk(id);
    
    if (!curso) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    
    // Soft delete: marcar como inactivo
    await curso.update({ activo: false });
    
    res.json({
      message: 'Curso desactivado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar curso:', error);
    res.status(500).json({ error: error.message });
  }
};