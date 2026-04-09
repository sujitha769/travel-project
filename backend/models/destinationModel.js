const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema({
  name: String,
  subtitle: String,
  image: String
});

module.exports = mongoose.model("Destination", destinationSchema);