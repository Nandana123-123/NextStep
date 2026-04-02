const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.post("/register", async (req, res) => {
  const { name, email, password, stream } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({ name, email, password: hashed, stream });
  await user.save();

  res.json("Registered");
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json("Wrong password");

  res.json(user);
});

module.exports = router;