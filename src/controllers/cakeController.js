const { Cake, Category } = require("../models");

// GET ALL
const getAllCakes = async (req, res) => {
  try {
    const cakes = await Cake.findAll({
      include: { model: Category }
    });
    res.json(cakes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
const getCakeById = async (req, res) => {
  try {
    const cake = await Cake.findByPk(req.params.id, {
      include: { model: Category }
    });
    if (!cake) return res.status(404).json({ message: "Cake not found" });
    res.json(cake);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE
const createCake = async (req, res) => {
  try {
    const { name, price, stock, CategoryId } = req.body;

    if (!CategoryId) {
      return res.status(400).json({ message: "Category wajib dipilih" });
    }

    const cake = await Cake.create({
      name,
      price,
      stock,
      CategoryId,
    });

    res.status(201).json(cake);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updateCake = async (req, res) => {
  try {
    const cake = await Cake.findByPk(req.params.id);
    if (!cake) return res.status(404).json({ message: "Cake not found" });

    const { name, price, stock, CategoryId } = req.body;

    if (!CategoryId) {
      return res.status(400).json({ message: "Category tidak boleh kosong" });
    }

    await cake.update({
      name,
      price,
      stock,
      CategoryId,
    });

    res.json(cake);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
const deleteCake = async (req, res) => {
  try {
    const cake = await Cake.findByPk(req.params.id);
    if (!cake) return res.status(404).json({ message: "Cake not found" });

    await cake.destroy();
    res.json({ message: "Cake deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCakes,
  getCakeById,
  createCake,
  updateCake,
  deleteCake,
};
