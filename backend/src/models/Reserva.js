const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  sesion_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'sesiones',
      key: 'id'
    }
  },
  participante_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'participantes',
      key: 'id'
    }
  },
  estado: {
    type: DataTypes.STRING,
    defaultValue: 'confirmada',
    validate: {
      isIn: [['confirmada', 'cancelada']]
    }
  },
  notas_participante: {
    type: DataTypes.TEXT
  },
  fecha_reserva: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  fecha_cancelacion: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'reservas',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['sesion_id', 'participante_id'] },
    { fields: ['estado'] }
  ]
});

module.exports = Reserva;