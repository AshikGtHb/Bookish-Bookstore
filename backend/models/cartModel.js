import mongoose from "mongoose";

const CartSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  cart: { type: Array, default: [] }
});

export default mongoose.model("Cart", CartSchema);
