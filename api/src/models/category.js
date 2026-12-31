const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'categories_slug',
    validate: {
      is: { args: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, msg: 'Slug deve ter apenas letras minúsculas, números e hífens' },
      len: [1, 255]
    }
  },
  use_in_menu: { type: DataTypes.BOOLEAN, defaultValue: false, validate: { isIn: [[true, false]] } }
}, { tableName: 'categories', timestamps: true, underscored: true });
