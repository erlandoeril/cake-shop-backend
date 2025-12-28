const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const { getAllCakes, getCakeById, createCake, updateCake, deleteCake } = require("../controllers/cakeController");

// Read
router.get("/", getAllCakes);
router.get("/:id", getCakeById);

// Create, Update, Delete → butuh login
router.post("/", authMiddleware, createCake);
router.put("/:id", authMiddleware, updateCake);
router.delete("/:id", authMiddleware, deleteCake);

module.exports = router;
