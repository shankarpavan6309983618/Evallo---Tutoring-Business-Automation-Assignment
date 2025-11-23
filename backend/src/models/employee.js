const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Employee = sequelize.define('employee', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  organisation_id: { type: DataTypes.INTEGER },
  first_name: { type: DataTypes.STRING },
  last_name: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING },
  phone: { type: DataTypes.STRING }
},{
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Employee;
