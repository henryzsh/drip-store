const { DataTypes } = require('sequelize');

module.exports = (indice) => ({
  type: DataTypes.STRING,
  allowNull: false,
  unique: indice,
  validate: {
    is: { args: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, msg: 'Slug deve ter apenas letras minúsculas, números e hífens' },
    len: [1, 255]
  }
});
