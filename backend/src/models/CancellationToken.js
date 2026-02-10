const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CancellationToken = sequelize.define('CancellationToken', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  reserva_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'reservas',
      key: 'id'
    }
  },
  usado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  expira_en: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  tableName: 'cancellation_tokens',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['token'] },
    { fields: ['reserva_id'] },
    { fields: ['expira_en'] }
  ]
});

module.exports = CancellationToken;