const { User } = require("../models");
const bcrypt = require("bcrypt");

module.exports = async () => {
  const existing = await User.findOne({ where: { username: "admin" } });
  if (!existing) {
    const hashed = await bcrypt.hash("password123", 10);
    await User.create({ username: "admin", password: hashed });
    console.log("✅ Admin user seeded");
  } else {
    console.log("⚠️ Admin user already exists, skipping seeder");
  }
};
