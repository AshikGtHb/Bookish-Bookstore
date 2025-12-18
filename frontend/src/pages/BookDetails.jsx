// frontend/src/pages/BookDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./BookDetails.css";
import Topbar from "../components/Topbar";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from 'react-router-dom';
import { useCart } from "../context/CartContext";

export default function BookDetails() {
  const [user] = useAuthState(auth);

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hoverValue, setHoverValue] = useState(0);
  const [sortBy, setSortBy] = useState("newest");

  const { id } = useParams();
  const [details, setDetails] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();


  /* Fetch Book + Reviews */
  useEffect(() => {
    const fetchBook = async () => {
      const res = await axios.get(`http://localhost:5001/api/books/${id}`);
      setBook(res.data);

      // then fetch reviews
      const r = await axios.get(`http://localhost:5001/api/reviews/book/${id}`);
      setReviews(r.data);
    }

    fetchBook();
  }, [id]);

  useEffect(() => {
    if (!book) return; // wait for book to load

    const detailURL = `https://openlibrary.org/api/books?bibkeys=ISBN:${book.isbn}&jscmd=details&format=json`;

    async function getDetails() {
      try {
        const response = await fetch(detailURL);
        const data = await response.json();
        setDetails(data[`ISBN:${book.isbn}`]?.details ?? {}); // chaining .details to ISBN associated with given JSON 
      } catch (error) {
        console.error("Details fetch error:", error);
      }
    }

    getDetails();
  }, [book]);


  function handleBack() {
    navigate(`/catalogue`);
  }

  /* Average Rating */
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1)
      : 0;

  const reviewCountText =
    reviews.length === 1 ? "1 Review" : `${reviews.length} Reviews`;

  /* Sorting */
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "highest") return b.rating - a.rating;
    if (sortBy === "lowest") return a.rating - b.rating;
    return new Date(b.createdAt) - new Date(a.createdAt); // newest
  });

  /* Submit Review */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return alert("Please choose a rating.");
    if (!comment.trim()) return alert("Comment cannot be empty.");

    await axios.post("http://localhost:5001/api/reviews", {
      bookId: id,
      user: user ? user.email : "Anonymous",
      rating,
      comment,
    });

    setRating(0);
    setComment("");

    const updated = await axios.get(
      `http://localhost:5001/api/reviews/book/${id}`
    );
    setReviews(updated.data);
  };

  if (!book) return <div>Loading...</div>;

  return (
    <>
      <Topbar />
      <button className="back-bttn" onClick={handleBack}>⬅</button>


      {/* ⭐ consistent spacing exactly like HomePage */}
      <div className="page-spacer"></div>

      {/* ⭐ wrap content in SAME .container used everywhere */}
      <div className="container details-wrapper">

        <div className="details-container">

          {/* LEFT - BOOK INFO */}
          <div className="book-info">
            <div className="book-img-container">
            <img
              src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`}
              alt={book.title}
              className="details-cover"
            />
            </div>

            <div className="details">
              <h1>{book.title}</h1>
              <p className="author">{book.author}</p>
              <p className="price">${book.price}</p>

            <div className="review-header-main">
              
              <span className="average-main">
              <div> <nobr> {avgRating} / 5.0  </nobr> <nobr className="count-main"> ({reviewCountText})</nobr> </div>
               
                
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    {avgRating >= i + 1
                      ? "★"
                      : avgRating > i
                        ? <nobr className="half-star">1/2</nobr>
                        : "✩"}
                  </span>
                ))}
                
              </span>
            </div>


              {/* if details are available, return given */}
              {details ? (
                <div className="book-extra">
                  <p><b>Publisher:</b> {details.publishers?.[0]}</p>
                  <p><b>Publish Date:</b> {details.publish_date}</p>
                  <p><b>Pages:</b> {details.number_of_pages}</p>

                  <p><b>Description:</b> {details.description?.value || details.description || "No description available"}</p>
                </div>
              ) : (
                <p>Fetching more details...</p>
              )}

              <button className="addcart" onClick={() => addToCart(book)}>Add to Cart</button>
            </div>
          </div>

          {/* RIGHT - REVIEWS */}
          <div className="reviews-section">
            <h2>Reviews</h2>

            <div className="review-header">
              
              <span className="average">
                <nobr> {avgRating} / 5.0  </nobr> <nobr className="count"> ({reviewCountText})</nobr>
                <p></p>

                
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    {avgRating >= i + 1
                      ? "★"
                      : avgRating > i
                        ? <nobr className="half-star">1/2</nobr>
                        : "✩"}
                  </span>
                ))}
                
              </span>
            </div>

            <form className="review-form" onSubmit={handleSubmit}>
              <label>Rating:</label>

              <div className="star-row">
                {[1, 2, 3, 4, 5].map((num) => (
                  <span
                    key={num}
                    className={`star ${(hoverValue || rating) >= num ? "filled" : ""}`}
                    onMouseEnter={() => setHoverValue(num)}
                    onMouseLeave={() => setHoverValue(0)}
                    onClick={() => setRating(num)}
                  >
                    ★
                  </span>
                ))}
              </div>

              <textarea
                placeholder="Write a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button type="submit" className="submit-btn">Submit Review</button>
            </form>

            <div className="sort-row">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="highest">Highest Rating</option>
                <option value="lowest">Lowest Rating</option>
              </select>
            </div>

            <div className="review-list">
              {sortedReviews.length === 0 && <p>No reviews yet.</p>}

              {sortedReviews.map((r) => (
                <div key={r._id} className="review-card">
                  <div className="review-stars">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </div>
                  <p className="review-user">{r.user}</p>
                  <p className="review-comment">{r.comment}</p>
                  <p className="review-date">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
