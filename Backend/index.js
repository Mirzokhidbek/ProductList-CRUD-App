const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const itemRoutes = require("./routers/itemRoutes");

// Read settings from Backend/.env if it exists (Node.js 20.12+).
try {
  process.loadEnvFile();
} catch {
  // No .env file: use the defaults below.
}

// Not 5000: on macOS that port is taken by AirPlay Receiver.
const PORT = process.env.PORT || 5050;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/shop";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/item", itemRoutes);

// Unknown routes
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Broken JSON in the request body and other unexpected errors.
// Express needs all 4 arguments to treat this as an error handler.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body must be valid JSON" });
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

// Start the server only after the database is connected.
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app
      .listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`))
      .on("error", (err) => {
        console.error(
          err.code === "EADDRINUSE" ? `Port ${PORT} is already in use. Set another PORT in .env.` : err.message
        );
        process.exit(1);
      });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
