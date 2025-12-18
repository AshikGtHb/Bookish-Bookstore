
import "./CartItem.css";

function CartItem({ book, onRemove, onIncrease, onDecrease }) {
    const coverUrl = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
  return (
    <div className="cart-item">
      <div className="cart-item-left">
        <img
          src={coverUrl}
          alt={book.title}
          className="cart-item-img"
        />
      </div>

      <div className="cart-item-right">
        <div className="cart-item-info">
          <h3 className="cart-item-title">{book.title}</h3>
          <p className="cart-item-author">{book.author || "Unknown author"}</p>
        </div>

        <div className="cart-item-actions">
          <div className="quantity-controls">
            <button
              className="qty-btn"
              onClick={() => onDecrease(book._id)}
            >
              −
            </button>
            <span className="qty-value">{book.quantity}</span>
            <button
              className="qty-btn"
              onClick={() => onIncrease(book._id)}
            >
              +
            </button>
          </div>

          <span className="cart-item-price">
            ${(book.price * book.quantity).toFixed(2)}
          </span>

          <button
            className="cart-item-remove"
            onClick={() => onRemove(book._id)}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;