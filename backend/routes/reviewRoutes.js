import express from "express";
import {
  createReview,
  getReviewsForBook,
} from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", createReview);
router.get("/book/:bookId", getReviewsForBook);

export default router;

