const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: String,
  date: String,
  description: String,
  image: String
});

module.exports = mongoose.model("Article", articleSchema);