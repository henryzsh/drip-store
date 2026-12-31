const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// o MySQL devolve DECIMAL como texto
const money = (field, extra) => ({
  type: DataTypes.DECIMAL(10, 2),
  allowNull: false,
  get() {
    const value = this.getDataValue(field);
    return value === null || value === undefined ? value : Number(value);
  },
  ...extra,
});

class Product extends Model {
  get activePrice() {
    return this.price_with_discount > 0 ? this.price_with_discount : this.price;
  }
}

Product.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  enabled: { type: DataTypes.BOOLEAN, defaultValue: false },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'uq_product_slug',
    validate: { is: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  },
  use_in_menu: { type: DataTypes.BOOLEAN, defaultValue: false },
  stock: { type: DataTypes.INTEGER, defaultValue: 0, validate: { min: 0 } },
  description: { type: DataTypes.STRING(1000) },
  price: money('price', { validate: { min: 0.01 } }),
  price_with_discount: money('price_with_discount', { defaultValue: 0, validate: { min: 0 } }),
  brand: { type: DataTypes.STRING(100) },
  gender: { type: DataTypes.STRING(50) },
  condition: { type: DataTypes.STRING(50) },
  code: { type: DataTypes.STRING(50) },
  rating: { type: DataTypes.FLOAT },
  reviews: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  sequelize,
  modelName: 'Product',
  tableName: 'products',
  underscored: true,
  validate: {
    discountBelowPrice() {
      if (Number(this.price_with_discount) >= Number(this.price)) {
        throw new Error('O preço com desconto deve ser menor que o preço');
      }
    },
  },
});

module.exports = Product;
