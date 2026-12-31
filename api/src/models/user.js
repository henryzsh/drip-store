const { Model, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
const sequelize = require('../config/database');

const optional = (size = 255) => ({ type: DataTypes.STRING(size), allowNull: true });

class User extends Model {
  static findByEmailWithPassword(email) {
    return this.scope('withPassword').findOne({ where: { email: String(email).trim().toLowerCase() } });
  }

  comparePassword(password) {
    return bcrypt.compare(password, this.password);
  }
}

User.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  firstname: { type: DataTypes.STRING(100), allowNull: false, validate: { notEmpty: true } },
  surname: { type: DataTypes.STRING(100), allowNull: false, validate: { notEmpty: true } },
  email: { type: DataTypes.STRING, allowNull: false, unique: 'uq_user_email', validate: { isEmail: true } },
  password: { type: DataTypes.STRING, allowNull: false },
  is_admin: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  cpf: optional(14),
  phone: optional(20),
  zipcode: optional(9),
  street: optional(),
  number: optional(20),
  complement: optional(),
  district: optional(),
  city: optional(),
  state: optional(50),
}, {
  sequelize,
  modelName: 'User',
  tableName: 'users',
  underscored: true,
  defaultScope: { attributes: { exclude: ['password'] } },
  scopes: { withPassword: {} },
  hooks: {
    beforeValidate: (user) => {
      if (user.email) user.email = user.email.trim().toLowerCase();
    },
    beforeSave: async (user) => {
      if (user.changed('password')) user.password = await bcrypt.hash(user.password, 10);
    },
  },
});

module.exports = User;
