const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const slug = require('./slug');

// DECIMAL e não FLOAT: 119.90 viraria 119.9000015 e sumiria do filtro price-range=100-119.90.
const preco = (campo) => ({
  type: DataTypes.DECIMAL(10, 2),
  allowNull: false,
  validate: { isDecimal: true, min: 0, max: 99999999.99 },
  get() {
    const valor = this.getDataValue(campo);
    return valor == null ? valor : Number(valor);
  }
});

module.exports = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  enabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, validate: { isIn: [[true, false]] } },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  slug: slug('products_slug'),
  use_in_menu: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, validate: { isIn: [[true, false]] } },
  stock: { type: DataTypes.INTEGER, defaultValue: 0, validate: { isInt: true, min: 0, max: 2147483647 } },
  description: { type: DataTypes.STRING(1000), validate: { len: [0, 1000] } },
  price: preco('price'),
  price_with_discount: preco('price_with_discount')
}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
  validate: {
    descontoMenorQuePreco() {
      if (this.price_with_discount > this.price) throw new Error('Preço com desconto não pode ser maior que o preço');
    }
  }
});
