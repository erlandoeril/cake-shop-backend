const sequelize = require("../config/database");
const Category = require("./Category");
const Cake = require("./Cake");
const Customer = require("./Customer");
const User = require("./User");

// Relasi
Category.hasMany(Cake);
Cake.belongsTo(Category);

module.exports = {
  sequelize,
  Category,
  Cake,
  Customer,
  User,
};
