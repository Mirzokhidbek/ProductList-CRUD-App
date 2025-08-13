const mongoose = require("mongoose");

const productScheme = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: Number,
    description: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productScheme);
