const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sesion = sequelize.define('Sesion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  curso_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'cursos',
      key: 'id'
    }
  },
  fecha_hora: {
    type: DataTypes.DATE,
    allowNull: false
  },
  cupo_maximo: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  cupo_reservado: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      max: function(value) {
        if (value > this.cupo_maximo) {
          throw new Error('Cupo reservado no puede exceder cupo máximo');
        }
      }
    }
  },
  ubicacion: {
    type: DataTypes.STRING
  },
  notas: {
    type: DataTypes.TEXT
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'sesiones',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['curso_id'] },
    { fields: ['fecha_hora'] }
  ]
});

module.exports = Sesion;