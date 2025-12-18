import { useCart } from "../context/CartContext";

function CartMessage() {
  const { message } = useCart();
  if (!message) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: "80px",
        right: "20px",
        background: "#333",
        color: "#fff",
        padding: "10px 16px",
        borderRadius: "8px",
        fontSize: "0.9rem",
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        opacity: 0.95,
      }}
    >
      {message}
    </div>
  );
}
export default CartMessage;