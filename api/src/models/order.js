const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const money = (field) => ({
  type: DataTypes.DECIMAL(10, 2),
  allowNull: false,
  get() {
    return Number(this.getDataValue(field));
  },
});

// o MariaDB devolve JSON como texto
const json = (field) => ({
  type: DataTypes.JSON,
  allowNull: false,
  get() {
    const value = this.getDataValue(field);
    return typeof value === 'string' ? JSON.parse(value) : value;
  },
});

class Order extends Model {}

Order.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: 'Pedido recebido' },
  subtotal: money('subtotal'),
  discount: money('discount'),
  freight: money('freight'),
  total: money('total'),
  coupon: { type: DataTypes.STRING(50) },
  customer: json('customer'),
  delivery: json('delivery'),
  // do cartão só entram o titular e os 4 últimos dígitos
  payment: json('payment'),
}, { sequelize, modelName: 'Order', tableName: 'orders', underscored: true });

class OrderItem extends Model {}

OrderItem.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  order_id: { type: DataTypes.INTEGER, allowNull: false },
  product_id: { type: DataTypes.INTEGER, allowNull: true },
  name: { type: DataTypes.STRING, allowNull: false },
  image: { type: DataTypes.STRING(500) },
  size: { type: DataTypes.STRING(50) },
  color: { type: DataTypes.STRING(50) },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  unit_price: money('unit_price'),
}, { sequelize, modelName: 'OrderItem', tableName: 'order_items', underscored: true, timestamps: false });

module.exports = { Order, OrderItem };
