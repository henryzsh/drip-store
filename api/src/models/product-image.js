const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class ProductImage extends Model {}

ProductImage.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  product_id: { type: DataTypes.INTEGER, allowNull: false },
  enabled: { type: DataTypes.BOOLEAN, defaultValue: false },
  path: { type: DataTypes.STRING(500), allowNull: false, validate: { notEmpty: true } },
}, { sequelize, modelName: 'ProductImage', tableName: 'product_images', underscored: true, timestamps: false });

module.exports = ProductImage;
