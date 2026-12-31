const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('OrderItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  order_id: { type: DataTypes.INTEGER, allowNull: false },
  product_id: { type: DataTypes.INTEGER },
  name: { type: DataTypes.STRING, allowNull: false },
  size: { type: DataTypes.STRING },
  color: { type: DataTypes.STRING },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  unit_price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    get() {
      return Number(this.getDataValue('unit_price'));
    }
  }
}, { tableName: 'order_items', timestamps: false });
