const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
const sequelize = require('../config/database');

const opcional = (tamanho) => ({ type: DataTypes.STRING(tamanho), validate: { len: [0, tamanho] } });

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  firstname: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  surname: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true, len: [1, 255] } },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'users_email',
    validate: { isEmail: { msg: 'Email inválido' }, len: [1, 255] }
  },
  password: { type: DataTypes.STRING, allowNull: false },
  cpf: opcional(14),
  phone: opcional(20),
  zipcode: opcional(9),
  street: opcional(255),
  number: opcional(20),
  complement: opcional(255),
  district: opcional(255),
  city: opcional(255),
  state: opcional(50),
  is_admin: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  token_version: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true,
  defaultScope: { attributes: { exclude: ['password'] } },
  scopes: { withPassword: {} },
  hooks: {
    beforeSave: async (user) => {
      if (user.changed('password')) user.password = await bcrypt.hash(user.password, 10);
    }
  }
});

module.exports = User;
