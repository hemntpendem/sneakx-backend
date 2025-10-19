import mongoose from "mongoose";
import Sneaker from "./models/Sneaker.js";
import fs from "fs";
import path from "path";

// MongoDB connection string
const mongoURI = "mongodb+srv://pendemhemant:QGAJvjx5SgmvfYHN@sneakx.5mzwueh.mongodb.net/sneakx?retryWrites=true&w=majority";

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("MongoDB connected");

    // Clear existing data
    await Sneaker.deleteMany({});

    // Helper function to read and map JSON files
    const mapJSON = (fileName) => {
      const data = JSON.parse(fs.readFileSync(path.join("./data", fileName), "utf-8"));
      return data.map(item => ({
        name: item.name,
        image: item.img,
        price: item.price,
        oldPrice: item.oldPrice,
        category: item.category || "general"
      }));
    };

    // Insert all JSON files
    await Sneaker.insertMany(mapJSON("products.json"));
await Sneaker.insertMany(mapJSON("mensproducts.json"));
await Sneaker.insertMany(mapJSON("womenproducts.json"));
await Sneaker.insertMany(mapJSON("kidsproducts.json"));


    console.log("All sneaker data seeded successfully!");
    mongoose.disconnect();
  })
  .catch(err => console.error("MongoDB connection error:", err));
