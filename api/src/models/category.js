const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const slug = require('./slug');

module.exports = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  slug: slug('categories_slug'),
  use_in_menu: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, validate: { isIn: [[true, false]] } }
}, { tableName: 'categories', timestamps: true, underscored: true });
