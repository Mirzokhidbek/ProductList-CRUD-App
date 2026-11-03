const mongoose = require("mongoose");
const Product = require("../models/Product");

// Only these fields can be set from a request.
const pickFields = ({ name, price, description } = {}) => {
  const data = {};
  if (name !== undefined) data.name = name;
  if (price !== undefined) data.price = price;
  if (description !== undefined) data.description = description;
  return data;
};

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Turns Mongoose errors into a clear status code and message.
const sendError = (res, error, fallbackMessage) => {
  if (error instanceof mongoose.Error.ValidationError) {
    const message = Object.values(error.errors)
      .map((e) => (e.name === "CastError" ? `${e.path} must be a ${e.kind.toLowerCase()}` : e.message))
      .join(", ");
    return res.status(400).json({ message });
  }
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: `${error.path} must be a ${error.kind.toLowerCase()}` });
  }
  return res.status(500).json({ message: fallbackMessage, error: error.message });
};

// POST /api/item/add-new-item
const AddItem = async (req, res) => {
  try {
    const product = await Product.create(pickFields(req.body));
    res.status(201).json({ message: "Product added", product });
  } catch (error) {
    sendError(res, error, "Error adding product");
  }
};

// GET /api/item/product-list
const GetAllItems = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    sendError(res, error, "Error getting products");
  }
};

// GET /api/item/product-list/:id
const GetItemId = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    sendError(res, error, "Error getting product");
  }
};

// PUT /api/item/product/:id
const EditItem = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product updated", product });
  } catch (error) {
    sendError(res, error, "Error updating product");
  }
};

// DELETE /api/item/product/:id
const DeleteItem = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted", product });
  } catch (error) {
    sendError(res, error, "Error deleting product");
  }
};

module.exports = { AddItem, GetAllItems, GetItemId, EditItem, DeleteItem };
