import express from "express";
import Cart from "../models/cartModel.js";

const router = express.Router();

// Get cart for a user
router.post("/get", async (req, res) => {
  try {
    const { email } = req.body;

    let userCart = await Cart.findOne({ email });

    if (!userCart) return res.json({ cart: [] });

    res.json({ cart: userCart.cart });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Save cart for a user
router.post("/save", async (req, res) => {
  try {
    const { email, cart } = req.body;

    await Cart.findOneAndUpdate(
      { email },
      { cart },
      { new: true, upsert: true }
    );

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/clear/:email", async (req, res) => {
  try {
    const email = req.params.email;

    const cartDoc = await Cart.findOne({ email });

    if (!cartDoc) {
      return res.json({ message: "Cart already empty" });
    }

    cartDoc.cart = [];
    await cartDoc.save();

    res.json({ message: "Cart cleared successfully" });
  } catch (err) {
    console.error("Cart clear error:", err);
    res.status(500).json({ message: "Failed to clear cart" });
  }
});

export default router;
