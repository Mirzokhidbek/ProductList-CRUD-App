const express = require("express");
const cors = require("cors"); // ✅ Import cors
const mongoose = require("mongoose");
const itemRoutes = require("./routers/itemRoutes");

const app = express();

app.use(cors()); // ✅ Enable CORS for all origins
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

mongoose
  .connect("mongodb://localhost:27017/shop")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Mongo connection error:", err));

app.use("/api/item", itemRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
