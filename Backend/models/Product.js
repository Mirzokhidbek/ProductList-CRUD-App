const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name must be 100 characters or less"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price can not be negative"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Description must be 500 characters or less"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
