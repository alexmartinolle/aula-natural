const { sequelize } = require('../src/models');

async function dropUniqueIndex() {
  try {
    console.log('Eliminando índice único de reservas...');
    
    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('Conexión establecida correctamente.');
    
    // Obtener todos los índices de la tabla reservas
    const [results] = await sequelize.query(`
      PRAGMA index_list('reservas')
    `);
    
    console.log('Índices encontrados:', results);
    
    // Buscar y eliminar el índice único
    for (const index of results) {
      if (index.name.includes('unique') || (index.name.includes('sesion_id') && index.name.includes('participante_id'))) {
        try {
          console.log(`Eliminando índice: ${index.name}`);
          await sequelize.query(`DROP INDEX IF EXISTS \`${index.name}\``);
          console.log(`Índice ${index.name} eliminado correctamente.`);
        } catch (error) {
          console.log(`Error al eliminar índice ${index.name}:`, error.message);
        }
      }
    }
    
    console.log('Migración completada exitosamente.');
    
  } catch (error) {
    console.error('Error durante la migración:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

// Ejecutar migración
dropUniqueIndex();
