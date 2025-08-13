const Product = require("../modules/Product");

const AddItem = async (req, res) => {
  const { name, price, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  try {
    const product = new Product({ name, price, description });
    await product.save();
    res.status(201).json({ message: "Item is added", product });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error adding product", error: err.message });
  }
};

//get Item
const GetItemId = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found " });
    }
    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error get  product list", error: err.message });
  }
};

//edit product

const EditItem = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) {
      return res.status(404).json({ message: "Product not found " });
    }

    res.json({ message: "Product Updated", updated });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating product", error: err.message });
  }
};

//delete item

const DeleteItem = async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted", deleted });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting product", error: error.message });
  }
};

//get all Items

const GetAllItems = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error getting all products", error: err.message });
  }
};

module.exports = { AddItem, GetItemId, EditItem, DeleteItem, GetAllItems };
