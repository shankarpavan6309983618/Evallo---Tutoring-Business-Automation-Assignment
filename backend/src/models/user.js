const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Organisation = require('./organisation');

const User = sequelize.define('user', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  organisation_id: { type: DataTypes.INTEGER, references: { model: 'organisations', key: 'id' } },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING }
},{
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

User.belongsTo(Organisation, { foreignKey: 'organisation_id' });

module.exports = User;
