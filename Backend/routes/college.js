const express = require("express");
const router = express.Router();
const College = require("../models/College");

router.get("/", async (req, res) => {
  const { city, course } = req.query;

  const colleges = await College.find({
    city,
    courses: course
  });

  res.json(colleges);
});

module.exports = router;