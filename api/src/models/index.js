const sequelize = require('../config/database');
const User = require('./user');
const Category = require('./category');
const Product = require('./product');
const ProductImage = require('./product-image');
const ProductOption = require('./product-option');
const ProductCategory = require('./product-category');
const { Order, OrderItem } = require('./order');

const owned = (foreignKey, as) => ({ foreignKey, as, onDelete: 'CASCADE' });

Product.belongsToMany(Category, { through: ProductCategory, foreignKey: 'product_id', otherKey: 'category_id', as: 'categories' });
Category.belongsToMany(Product, { through: ProductCategory, foreignKey: 'category_id', otherKey: 'product_id', as: 'products' });
Product.hasMany(ProductImage, owned('product_id', 'images'));
ProductImage.belongsTo(Product, { foreignKey: 'product_id' });
Product.hasMany(ProductOption, owned('product_id', 'options'));
ProductOption.belongsTo(Product, { foreignKey: 'product_id' });

User.hasMany(Order, owned('user_id', 'orders'));
Order.belongsTo(User, { foreignKey: 'user_id' });
Order.hasMany(OrderItem, owned('order_id', 'items'));
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });
// apagar um produto não apaga o histórico de compras
Product.hasMany(OrderItem, { foreignKey: 'product_id', onDelete: 'SET NULL' });

module.exports = { sequelize, User, Category, Product, ProductImage, ProductOption, ProductCategory, Order, OrderItem };
