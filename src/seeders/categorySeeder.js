const { Category } = require("../models");

module.exports = async () => {
  await Category.bulkCreate([
    { name: "Kue Basah" },
    { name: "Kue Kering" },
    { name: "Cake Ulang Tahun" },
  ]);
};
