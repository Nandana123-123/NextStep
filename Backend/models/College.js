const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema({
  name: String,
  city: String,
  courses: [String],
  website: String,
  rating: Number
});

module.exports = mongoose.model("College", CollegeSchema);