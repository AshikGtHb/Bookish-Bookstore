import React, { useState } from "react";
import { addReview } from "../services/reviewService.js";

const AddReviewForm = ({ bookId, onReviewAdded }) => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addReview(bookId, { name, rating, comment });

    onReviewAdded(); // reload reviews
    setName("");
    setRating(5);
    setComment("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        maxWidth: "600px",
        marginTop: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Add a Review</h3>

      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <select
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      >
        <option value="5">⭐ 5 - Excellent</option>
        <option value="4">⭐ 4 - Good</option>
        <option value="3">⭐ 3 - Average</option>
        <option value="2">⭐ 2 - Poor</option>
        <option value="1">⭐ 1 - Terrible</option>
      </select>

      <textarea
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          height: "80px",
        }}
      />

      <button
        type="submit"
        style={{
          marginTop: "15px",
          background: "#4a90e2",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Submit Review
      </button>
    </form>
  );
};

export default AddReviewForm;
