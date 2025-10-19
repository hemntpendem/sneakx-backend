import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Sneaker from "./models/Sneaker.js";

const app = express();

// Use Render's dynamic port or fallback to 5000 locally
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection string from Atlas
// ⚠️ Make sure your Atlas allows access from anywhere (0.0.0.0/0)
const mongoURI = process.env.MONGO_URI || "mongodb+srv://pendemhemant:QGAJvjx5SgmvfYHN@sneakx.5mzwueh.mongodb.net/sneakx";

// Connect to MongoDB with proper options
mongoose
  .connect(mongoURI, {
    serverSelectionTimeoutMS: 5000, // fail fast if cannot connect
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.get("/api/sneakers", async (req, res) => {
  try {
    const sneakers = await Sneaker.find();
    res.json(sneakers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/api/sneakers/category/:category", async (req, res) => {
  try {
    const sneakers = await Sneaker.find({ category: req.params.category });
    res.json(sneakers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Root route
app.get("/", (req, res) => {
  res.send("SneakX API is running 👟");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
