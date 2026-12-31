const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const valor = (campo) => ({
  type: DataTypes.DECIMAL(10, 2),
  allowNull: false,
  get() {
    return Number(this.getDataValue(campo));
  }
});

// O MariaDB devolve JSON como texto.
const json = (campo) => ({
  type: DataTypes.JSON,
  allowNull: false,
  get() {
    const dados = this.getDataValue(campo);
    return typeof dados === 'string' ? JSON.parse(dados) : dados;
  }
});

module.exports = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: 'Pedido recebido' },
  subtotal: valor('subtotal'),
  discount: valor('discount'),
  freight: valor('freight'),
  total: valor('total'),
  coupon: { type: DataTypes.STRING(50) },
  customer: json('customer'),
  delivery: json('delivery'),
  // Do cartão só entram o titular e os 4 últimos dígitos.
  payment: json('payment')
}, { tableName: 'orders', timestamps: true, underscored: true });
