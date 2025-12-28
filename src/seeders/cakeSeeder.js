const { Cake } = require("../models");

module.exports = async () => {
  await Cake.bulkCreate([
    { name: "Brownies", price: 30000, stock: 10, CategoryId: 1 },
    { name: "Lapis Legit", price: 40000, stock: 10, CategoryId: 1 },
    { name: "Kastengel", price: 50000, stock: 10, CategoryId: 2 },
    { name: "Nastar", price: 45000, stock: 10, CategoryId: 2 },
    { name: "Black Forest", price: 250000, stock: 5, CategoryId: 3 },
  ]);
};
