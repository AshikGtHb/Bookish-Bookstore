import Order from "../models/orderModel.js";

// Create new order
export const createOrder = async (req, res) => {
  try {
    console.log("Incoming order data:", req.body);

    const order = new Order(req.body);

    console.log("About to save order...");
    const saved = await order.save();
    console.log("SAVE SUCCESS:", saved);

    return res.status(201).json(saved);
  } catch (err) {
    console.error("SAVE FAILED:", err);
    return res.status(500).json({ message: "Save failed", error: err });
  }
};


// Get all orders for a user
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .sort({ date: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Order fetch error:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};
