const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Category extends Model {}

Category.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false, validate: { notEmpty: true } },
  slug: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: 'uq_category_slug',
    validate: { is: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  },
  use_in_menu: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { sequelize, modelName: 'Category', tableName: 'categories', underscored: true });

module.exports = Category;
