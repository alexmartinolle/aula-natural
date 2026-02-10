const { sequelize } = require('../src/models');

async function migrateReservaIndex() {
  try {
    console.log('Iniciando migración del índice de reservas...');
    
    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('Conexión establecida correctamente.');
    
    // Eliminar el índice único existente si existe
    try {
      await sequelize.getQueryInterface().dropIndex('reservas', 'reservas_sesion_id_participante_id_unique');
      console.log('Índice único eliminado correctamente.');
    } catch (error) {
      console.log('El índice único no existía o ya fue eliminado.');
    }
    
    // Crear nuevo índice compuesto (no único)
    await sequelize.getQueryInterface().addIndex('reservas', ['sesion_id', 'participante_id'], {
      name: 'reservas_sesion_id_participante_id'
    });
    console.log('Nuevo índice compuesto creado correctamente.');
    
    console.log('Migración completada exitosamente.');
    
  } catch (error) {
    console.error('Error durante la migración:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

// Ejecutar migración
migrateReservaIndex();
