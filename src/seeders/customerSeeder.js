const { Customer } = require("../models");

module.exports = async () => {
  await Customer.bulkCreate([
    { name: "Andi", email: "andi@mail.com" },
    { name: "Budi", email: "budi@mail.com" },
    { name: "Citra", email: "citra@mail.com" },
  ]);
};
