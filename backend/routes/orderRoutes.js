import express from "express";
import { createOrder, getUserOrders } from "../controllers/orderController.js";

const router = express.Router();

// Create order
router.post("/create", createOrder);

// Get all orders for a specific user
router.get("/:userId", getUserOrders);

export default router;
