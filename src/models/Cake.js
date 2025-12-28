const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Cake = sequelize.define("Cake", {
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.INTEGER, allowNull: false },
  stock: { type: DataTypes.INTEGER, allowNull: false },
  CategoryId: { type: DataTypes.INTEGER, allowNull: false }
});

module.exports = Cake;
