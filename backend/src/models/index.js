const sequelize = require('../config/database');

// Importar modelos
const User = require('./User');
const Curso = require('./Curso');
const Sesion = require('./Sesion');
const Participante = require('./Participante');
const Reserva = require('./Reserva');
const CancellationToken = require('./CancellationToken');
const Newsletter = require('./Newsletter');
const EmailLog = require('./EmailLog');

// Definir relaciones
Curso.belongsTo(User, { foreignKey: 'instructor_id', as: 'instructor' });
User.hasMany(Curso, { foreignKey: 'instructor_id', as: 'cursos' });

Sesion.belongsTo(Curso, { foreignKey: 'curso_id', as: 'curso' });
Curso.hasMany(Sesion, { foreignKey: 'curso_id', as: 'sesiones' });

Reserva.belongsTo(Sesion, { foreignKey: 'sesion_id', as: 'sesion' });
Sesion.hasMany(Reserva, { foreignKey: 'sesion_id', as: 'reservas' });

Reserva.belongsTo(Participante, { foreignKey: 'participante_id', as: 'participante' });
Participante.hasMany(Reserva, { foreignKey: 'participante_id', as: 'reservas' });

CancellationToken.belongsTo(Reserva, { foreignKey: 'reserva_id', as: 'reserva' });
Reserva.hasOne(CancellationToken, { foreignKey: 'reserva_id', as: 'token' });

module.exports = {
  sequelize,
  User,
  Curso,
  Sesion,
  Participante,
  Reserva,
  CancellationToken,
  Newsletter,
  EmailLog
};