import Review from "../models/reviewModel.js";

// POST /api/reviews
export const createReview = async (req, res) => {
  try {
    const { bookId, user, rating, comment } = req.body;

    const review = await Review.create({
      book: bookId,
      user,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    console.error("Error creating review:", error.message);
    res.status(500).json({ message: "Error adding review" });
  }
};

// GET /api/reviews/book/:bookId
export const getReviewsForBook = async (req, res) => {
  try {
    const { bookId } = req.params;

    const reviews = await Review.find({ book: bookId }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error("Error getting reviews:", error.message);
    res.status(500).json({ message: "Error fetching reviews" });
  }
};
