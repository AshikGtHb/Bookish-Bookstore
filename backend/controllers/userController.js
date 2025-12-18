// backend/controllers/userController.js
import User from "../models/userModel.js";
import mongoose from "mongoose";

//Get Cart (with populated book details)
export const getCart = async (req, res) => {
  try {
    const { email } = req.body;

    let user = await User.findOne({ email }).populate("cart.bookId");

    // If user doesn't exist → create empty cart
    if (!user) {
      user = await User.create({ email, cart: [] });
      return res.json([]);
    }

    // Convert MongoDB populated cart → frontend structure
    const detailedCart = user.cart.map(item => ({
      _id: item.bookId._id,
      title: item.bookId.title,
      author: item.bookId.author,
      price: item.bookId.price,
      image: item.bookId.image,
      quantity: item.quantity
    }));

    res.json(detailedCart);
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ⭐ Save Cart (called whenever user adds/removes items)
export const updateCart = async (req, res) => {
  try {
    const { email, cart } = req.body;

    let user = await User.findOneAndUpdate(
      { email },
      { cart },
      { new: true, upsert: true }
    ).populate("cart.bookId");

    const detailedCart = user.cart.map(item => ({
      _id: item.bookId._id,
      title: item.bookId.title,
      author: item.bookId.author,
      price: item.bookId.price,
      image: item.bookId.image,
      quantity: item.quantity
    }));

    res.json(detailedCart);
  } catch (err) {
    console.error("Error updating cart:", err);
    res.status(500).json({ error: "Server error" });
  }
};