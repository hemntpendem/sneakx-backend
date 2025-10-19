import mongoose from "mongoose";

const sneakerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },   // from "img" in JSON
  price: { type: String, required: true },   // current price
  oldPrice: { type: String },                // old price
  category: { type: String, required: true } // men/women/kid/general
});

const Sneaker = mongoose.model("Sneaker", sneakerSchema);

export default Sneaker;
