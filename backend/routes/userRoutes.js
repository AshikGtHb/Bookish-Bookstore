import express from "express";
import { getCart, updateCart } from "../controllers/userController.js";

const router = express.Router();

router.post("/cart", getCart);
router.post("/cart/update", updateCart);

export default router;
