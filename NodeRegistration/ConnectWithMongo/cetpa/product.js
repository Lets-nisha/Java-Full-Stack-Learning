const mongoose = require("mongoose");

const ProductShema = new mongoose.Schema({
  name: String,
  brand: String,
  category: String,
});

module.exports = mongoose.model("users", ProductShema);
