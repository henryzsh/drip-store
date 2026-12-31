const { Sequelize } = require('sequelize');
require('dotenv').config({ quiet: true });

const { DB_NAME, DB_USER, DB_PASS, DB_HOST, DB_PORT, DB_DIALECT = 'mysql', DB_STORAGE } = process.env;

module.exports = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  dialect: DB_DIALECT,
  host: DB_HOST,
  port: DB_PORT,
  storage: DB_STORAGE,
  logging: false,
});
