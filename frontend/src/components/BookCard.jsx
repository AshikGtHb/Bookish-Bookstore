import "./BookCard.css";
import { Link } from "react-router-dom";

function BookCard({ book, addToCart }) {
  const coverUrl = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;

  return (
    <div className="book-card">

      {/* CLICKABLE AREA → Navigates to BookDetails */}
      <Link to={`/book/${book._id}`} className="book-link">
        <img
          src={coverUrl}
          alt={book.title}
          className="book-image"
          onError={(e) => (e.target.src = "https://via.placeholder.com/200x300?text=No+Cover")}
        />
        <h3 className="bookcard-title">{book.title}</h3>
        <p>{book.author}</p>
        <p>${book.price}</p>
      </Link>

      {/* NOT clickable, stays inside card */}
      <button onClick={() => addToCart(book)}>Add to Cart</button>
    </div>
  );
}

export default BookCard;
