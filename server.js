import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Sneaker from "./models/Sneaker.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoURI = "mongodb+srv://pendemhemant:QGAJvjx5SgmvfYHN@sneakx.5mzwueh.mongodb.net/sneakx";
mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Routes
app.get("/api/sneakers", async (req, res) => {
  try {
    const sneakers = await Sneaker.find();
    console.log("Fetched all sneakers:", sneakers.length);
    res.json(sneakers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Category-based route
app.get("/api/sneakers/category/:category", async (req, res) => {
  try {
    const category = req.params.category;
    console.log("Fetching category:", category);
    const sneakers = await Sneaker.find({ category });
    res.json(sneakers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Root route (optional test)
app.get("/", (req, res) => {
  res.send("SneakX API is running 👟");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
