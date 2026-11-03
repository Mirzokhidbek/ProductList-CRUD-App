const express = require("express");
const {
  AddItem,
  GetAllItems,
  GetItemId,
  EditItem,
  DeleteItem,
} = require("../controllers/item.controller");

const router = express.Router();

// POST   /api/item/add-new-item     => add a product
// GET    /api/item/product-list     => get all products
// GET    /api/item/product-list/:id => get one product
// PUT    /api/item/product/:id      => edit a product
// DELETE /api/item/product/:id      => delete a product
router.post("/add-new-item", AddItem);
router.get("/product-list", GetAllItems);
router.get("/product-list/:id", GetItemId);
router.put("/product/:id", EditItem);
router.delete("/product/:id", DeleteItem);

module.exports = router;
