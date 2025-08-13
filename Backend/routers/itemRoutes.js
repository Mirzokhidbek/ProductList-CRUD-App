const express = require("express");
const multer = require("multer");
const path = require("path");
const {
  AddItem,
  GetItemId,
  EditItem,
  DeleteItem,
  GetAllItems,
} = require("../controllers/item.controller");
const {
  UploadImage,
} = require("../../../admin-page/Backend/controllers/item.controller");

const router = express.Router();

//image uploads

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1000);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// API
router.post("/upload", upload.single("image"), UploadImage);
router.post("/add-new-item", AddItem);
router.get("/product-list/:id", GetItemId);
router.put("/product/:id", EditItem);
router.delete("/product/:id", DeleteItem);
router.get("/product-list", GetAllItems);
// /POST   /api/item/add-new-item     => add product
// /GET    /api/item/product-list     => Get all products
// /GET    /api/item/product-list/:id => Get product detail
// /PUT    /api/item/:id              => EDIT product
// /DELETE /api/item/:id              => DELETE product

module.exports = router; // ✅ This was missing
