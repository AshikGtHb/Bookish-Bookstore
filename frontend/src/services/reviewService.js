// frontend/src/services/reviewService.js
import axios from "axios";

const API_URL = "http://localhost:5001/api/reviews";

// POST → Add review
export const addReview = async (bookId, { name, rating, comment }) => {
  const res = await axios.post(API_URL, {
    bookId,
    user: name,
    rating: Number(rating),
    comment,
  });

  return res.data;
};

// GET → Fetch all reviews for a book
export const getReviews = async (bookId) => {
  const res = await axios.get(`${API_URL}/book/${bookId}`);
  return res.data;
};
