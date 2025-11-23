const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const EmployeeTeam = sequelize.define('employee_team', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  employee_id: { type: DataTypes.INTEGER },
  team_id: { type: DataTypes.INTEGER }
},{
  timestamps: true,
  createdAt: 'assigned_at',
  updatedAt: false
});

module.exports = EmployeeTeam;
