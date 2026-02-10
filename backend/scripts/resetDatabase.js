const { sequelize } = require('../src/models');
require('dotenv').config();

async function resetDatabase() {
  try {
    console.log('🗑️  Eliminando base de datos...');
    
    await sequelize.drop();
    console.log('✅ Base de datos eliminada');
    
    console.log('📦 Creando tablas...');
    await sequelize.sync({ force: true });
    console.log('✅ Tablas creadas');
    
    console.log('\n✨ Base de datos reseteada exitosamente\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

resetDatabase();