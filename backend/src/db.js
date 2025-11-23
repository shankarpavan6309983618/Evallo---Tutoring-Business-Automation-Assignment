const { Sequelize } = require('sequelize');
const {
  DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME
} = process.env;

const sequelize = new Sequelize(DB_NAME || 'hrms_db', DB_USER || 'user', DB_PASS || 'pass', {
  host: DB_HOST || 'localhost',
  port: DB_PORT || 5432,
  dialect: 'postgres',
  logging: false
});

module.exports = sequelize;
