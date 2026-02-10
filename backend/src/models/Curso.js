const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Curso = sequelize.define('Curso', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  instructor_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  duracion_minutos: {
    type: DataTypes.INTEGER
  },
  precio: {
    type: DataTypes.FLOAT
  },
  imagen_url: {
    type: DataTypes.STRING
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'cursos',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['activo'] }
  ]
});

module.exports = Curso;