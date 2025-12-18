import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import "../components/CartPage.css";

function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const handleCheckout = () => {
    const user = auth.currentUser;

    if (!user) {
      navigate("/login");
      return;
    }

    navigate("/checkout");
  };
  const subtotal = cart.reduce(
    (sum, b) => sum + (b.price || 0) * (b.quantity || 1),
    0
  );
  const shipping = cart.length > 0 ? 5 : 0;
  const discount = 0;
  const tax = +(subtotal * 0.13).toFixed(2);
  const total = +(subtotal + shipping + tax - discount).toFixed(2);

  return (
    <div className="cart-page">
      <h2 className="cart-title">My Cart</h2>

      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((b) => (
              <CartItem
                key={b._id}
                book={b}
                onRemove={removeFromCart}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Summary</h3>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Discount</span>
              <span>${discount.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-line total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
