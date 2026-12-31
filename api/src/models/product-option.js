const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('ProductOption', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  product_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  shape: { type: DataTypes.ENUM('square', 'circle'), defaultValue: 'square', validate: { isIn: [['square', 'circle']] } },
  radius: { type: DataTypes.INTEGER, defaultValue: 0, validate: { isInt: true, min: 0, max: 1000 } },
  type: { type: DataTypes.ENUM('text', 'color'), defaultValue: 'text', validate: { isIn: [['text', 'color']] } },
  values: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } }
}, { tableName: 'product_options', timestamps: false });
