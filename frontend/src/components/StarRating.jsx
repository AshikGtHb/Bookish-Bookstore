import React from "react";

const StarRating = ({ rating }) => {
  const totalStars = 5;

  return (
    <div style={{ color: "#f5b50a" }}>
      {Array.from({ length: totalStars }, (_, i) => (
        <span key={i}>
          {i < rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
};

export default StarRating;
