const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class ProductOption extends Model {
  get valueList() {
    return this.values.split(',');
  }
}

ProductOption.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  product_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(100), allowNull: false, validate: { notEmpty: true } },
  shape: { type: DataTypes.ENUM('square', 'circle'), defaultValue: 'square', validate: { isIn: [['square', 'circle']] } },
  radius: { type: DataTypes.INTEGER, defaultValue: 0 },
  type: { type: DataTypes.ENUM('text', 'color'), defaultValue: 'text', validate: { isIn: [['text', 'color']] } },
  values: { type: DataTypes.STRING(500), allowNull: false, validate: { notEmpty: true } },
}, { sequelize, modelName: 'ProductOption', tableName: 'product_options', underscored: true, timestamps: false });

module.exports = ProductOption;
