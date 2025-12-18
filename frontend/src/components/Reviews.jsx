import React, { useEffect, useState } from "react";
import { getReviews } from "../services/reviewService.js";
import StarRating from "./StarRating";

const Reviews = ({ bookId }) => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadReviews();
  }, [bookId]);

  const loadReviews = async () => {
    const data = await getReviews(bookId);
    setReviews(data);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Customer Reviews</h3>

      {reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((review) => (
        <div key={review._id}>
          <StarRating rating={review.rating} />
          <p>{review.user}</p>
          <p>{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default Reviews;
