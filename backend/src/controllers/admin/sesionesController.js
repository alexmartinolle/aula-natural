const { Sesion, Curso, Reserva, Participante } = require('../../models');

exports.obtener = async (req, res) => {
  try {
    const { id } = req.params;
    
    const sesion = await Sesion.findByPk(id, {
      include: [{
        model: Curso,
        as: 'curso',
        attributes: ['id', 'nombre']
      }]
    });
    
    if (!sesion) {
      return res.status(404).json({ error: 'Sesión no encontrada' });
    }
    
    res.json(sesion);
    
  } catch (error) {
    console.error('Error al obtener sesión:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { curso_id, fecha_hora, cupo_maximo, ubicacion, notas } = req.body;
    
    if (!curso_id || !fecha_hora || !cupo_maximo) {
      return res.status(400).json({ 
        error: 'curso_id, fecha_hora y cupo_maximo son requeridos' 
      });
    }
    
    // Verificar que el curso existe
    const curso = await Curso.findByPk(curso_id);
    if (!curso) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    
    const sesion = await Sesion.create({
      curso_id,
      fecha_hora,
      cupo_maximo,
      cupo_reservado: 0,
      ubicacion,
      notas,
      activo: true
    });
    
    res.status(201).json({
      message: 'Sesión creada exitosamente',
      sesion
    });
    
  } catch (error) {
    console.error('Error al crear sesión:', error);
    res.status(400).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha_hora, cupo_maximo, ubicacion, notas, activo } = req.body;
    
    const sesion = await Sesion.findByPk(id);
    
    if (!sesion) {
      return res.status(404).json({ error: 'Sesión no encontrada' });
    }
    
    // Validar que el nuevo cupo máximo no sea menor que las reservas actuales
    if (cupo_maximo && cupo_maximo < sesion.cupo_reservado) {
      return res.status(400).json({ 
        error: `No se puede reducir el cupo a ${cupo_maximo}. Ya hay ${sesion.cupo_reservado} reservas confirmadas.` 
      });
    }
    
    await sesion.update({
      fecha_hora: fecha_hora || sesion.fecha_hora,
      cupo_maximo: cupo_maximo || sesion.cupo_maximo,
      ubicacion: ubicacion !== undefined ? ubicacion : sesion.ubicacion,
      notas: notas !== undefined ? notas : sesion.notas,
      activo: activo !== undefined ? activo : sesion.activo
    });
    
    res.json({
      message: 'Sesión actualizada exitosamente',
      sesion
    });
    
  } catch (error) {
    console.error('Error al actualizar sesión:', error);
    res.status(400).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    
    const sesion = await Sesion.findByPk(id);
    
    if (!sesion) {
      return res.status(404).json({ error: 'Sesión no encontrada' });
    }
    
    // Verificar si tiene reservas activas
    const reservasActivas = await Reserva.count({
      where: {
        sesion_id: id,
        estado: 'confirmada'
      }
    });
    
    if (reservasActivas > 0) {
      return res.status(400).json({ 
        error: `No se puede eliminar. La sesión tiene ${reservasActivas} reserva(s) activa(s). Primero cancela las reservas o desactiva la sesión.` 
      });
    }
    
    // Soft delete
    await sesion.update({ activo: false });
    
    res.json({
      message: 'Sesión desactivada exitosamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar sesión:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerReservas = async (req, res) => {
  try {
    const { id } = req.params;
    
    const reservas = await Reserva.findAll({
      where: { sesion_id: id },
      include: [{
        model: Participante,
        as: 'participante',
        attributes: ['id', 'nombre', 'email', 'telefono']
      }],
      order: [['fecha_reserva', 'DESC']]
    });
    
    res.json(reservas);
    
  } catch (error) {
    console.error('Error al obtener reservas:', error);
    res.status(500).json({ error: error.message });
  }
};