const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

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
  enabled: { type: DataTypes.BOOLEAN, defaultValue: false, validate: { isIn: [[true, false]] } },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'products_slug',
    validate: {
      is: { args: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, msg: 'Slug deve ter apenas letras minúsculas, números e hífens' },
      len: [1, 255]
    }
  },
  use_in_menu: { type: DataTypes.BOOLEAN, defaultValue: false, validate: { isIn: [[true, false]] } },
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
