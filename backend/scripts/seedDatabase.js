const { User, Curso, Sesion, Participante, Reserva, Newsletter } = require('../src/models');
const { sequelize } = require('../src/models');
require('dotenv').config();

async function seedDatabase() {
  try {
    console.log('🌱 Sembrando datos iniciales...\n');
    
    // 1. Crear usuario administrador
    console.log('👤 Creando usuario admin...');
    const admin = await User.create({
      email: 'admin@aulanatural.com',
      password_hash: 'admin123', // Se hasheará automáticamente
      nombre: 'Administrador Aula Natural',
      rol: 'instructor'
    });
    console.log('   ✅ Admin creado - Email: admin@aulanatural.com, Password: admin123');
    
    // 2. Crear cursos
    console.log('\n📚 Creando cursos...');
    const cursos = await Curso.bulkCreate([
      {
        nombre: 'Introducción a la Macrobiótica',
        descripcion: 'Aprende los fundamentos de la alimentación macrobiótica y cómo aplicarla en tu vida diaria.',
        instructor_id: admin.id,
        duracion_minutos: 120,
        precio: 35.00,
        imagen_url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800',
        activo: true
      },
      {
        nombre: 'Cocina de Temporada',
        descripcion: 'Descubre cómo cocinar con ingredientes de temporada siguiendo principios macrobióticos.',
        instructor_id: admin.id,
        duracion_minutos: 180,
        precio: 45.00,
        imagen_url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
        activo: true
      },
      {
        nombre: 'Equilibrio y Bienestar',
        descripcion: 'Taller sobre equilibrio energético y bienestar a través de la alimentación consciente.',
        instructor_id: admin.id,
        duracion_minutos: 90,
        precio: 30.00,
        imagen_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
        activo: true
      }
    ]);
    console.log(`   ✅ ${cursos.length} cursos creados`);
    
    // 3. Crear sesiones futuras
    console.log('\n📅 Creando sesiones...');
    const hoy = new Date();
    const sesiones = [];
    
    for (let i = 0; i < cursos.length; i++) {
      const curso = cursos[i];
      
      // 3 sesiones por curso
      for (let j = 1; j <= 3; j++) {
        const fechaSesion = new Date(hoy);
        fechaSesion.setDate(hoy.getDate() + (i * 7) + (j * 2)); // Distribuir en las próximas semanas
        fechaSesion.setHours(10 + (j * 2), 0, 0, 0); // Horarios variados
        
        sesiones.push({
          curso_id: curso.id,
          fecha_hora: fechaSesion,
          cupo_maximo: 15,
          cupo_reservado: 0,
          ubicacion: 'Calle Ejemplo 123, Barcelona',
          notas: `Sesión ${j} de ${curso.nombre}`,
          activo: true
        });
      }
    }
    
    await Sesion.bulkCreate(sesiones);
    console.log(`   ✅ ${sesiones.length} sesiones creadas`);
    
    // 4. Crear participantes de ejemplo
    console.log('\n👥 Creando participantes de ejemplo...');
    const participantes = await Participante.bulkCreate([
      {
        nombre: 'María González',
        email: 'maria@example.com',
        telefono: '+34600111222'
      },
      {
        nombre: 'Juan Pérez',
        email: 'juan@example.com',
        telefono: '+34600222333'
      },
      {
        nombre: 'Ana Martínez',
        email: 'ana@example.com',
        telefono: '+34600333444'
      }
    ]);
    console.log(`   ✅ ${participantes.length} participantes creados`);
    
    // 5. Crear algunas reservas de ejemplo
    console.log('\n🎫 Creando reservas de ejemplo...');
    const primerasSesiones = await Sesion.findAll({ limit: 3 });
    const reservas = [];
    
    for (let i = 0; i < Math.min(participantes.length, primerasSesiones.length); i++) {
      reservas.push({
        sesion_id: primerasSesiones[i].id,
        participante_id: participantes[i].id,
        estado: 'confirmada',
        notas_participante: `Reserva de ejemplo ${i + 1}`,
        fecha_reserva: new Date()
      });
      
      // Incrementar cupo
      primerasSesiones[i].cupo_reservado += 1;
      await primerasSesiones[i].save();
    }
    
    await Reserva.bulkCreate(reservas);
    console.log(`   ✅ ${reservas.length} reservas creadas`);
    
    // 6. Añadir suscriptores al newsletter
    console.log('\n📧 Añadiendo suscriptores al newsletter...');
    await Newsletter.bulkCreate([
      { email: 'newsletter1@example.com', activo: true },
      { email: 'newsletter2@example.com', activo: true }
    ]);
    console.log('   ✅ 2 suscriptores añadidos');
    
    console.log('\n✨ Seed completado exitosamente!\n');
    console.log('📝 CREDENCIALES DE ACCESO:');
    console.log('   Email: admin@aulanatural.com');
    console.log('   Password: admin123\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedDatabase();