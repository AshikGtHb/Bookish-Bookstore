// backend/routes/bookRoutes.js
import express from "express";
import { getBooks, getBookById } from "../controllers/bookController.js";

const router = express.Router();

// /api/books
router.get("/", getBooks);

// /api/books/:id
router.get("/:id", getBookById);

export default router;

