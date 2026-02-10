const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // Error de validación de Sequelize
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Error de validación',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }
  
  // Error de constraint único
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      error: 'Ya existe un registro con estos datos',
      details: err.errors.map(e => e.message)
    });
  }
  
  // Error de clave foránea
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      error: 'Referencia inválida a otro registro'
    });
  }
  
  // Error genérico
  res.status(500).json({
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

module.exports = errorHandler;