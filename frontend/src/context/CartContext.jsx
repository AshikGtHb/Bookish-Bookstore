// CartContext.jsx
import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { auth } from "../firebase";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  //-------------------------------------------------------
  // Toast Message (unchanged)
  //-------------------------------------------------------
  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2000);
  };

  //-------------------------------------------------------
  //  1. Load cart after login (backend → frontend)
  //-------------------------------------------------------
  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        setCart([]);
        return;
      }

      try {
        const res = await axios.post(
          "http://localhost:5001/api/cart/get",
          { email: user.email }
        );

        // Load saved cart
        setCart(res.data.cart || []);
      } catch (err) {
        console.log("Error loading cart:", err);
      }
    });

    return unsub;
  }, []);

  //-------------------------------------------------------
  // 🔥 2. Auto-save cart to backend whenever it changes
  //-------------------------------------------------------
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    axios.post("http://localhost:5001/api/cart/save", {
      email: user.email,
      cart,
    });
  }, [cart]);

  //-------------------------------------------------------
  // 3. All original cart functions (fully preserved)
  //-------------------------------------------------------

  const addToCart = (book) => {
    setCart((prevCart) => {
      const existing = prevCart.find((b) => b._id === book._id);

      if (existing) {
        showMessage(`Increased quantity of “${book.title}”`);
        return prevCart.map((b) =>
          b._id === book._id
            ? { ...b, quantity: (b.quantity || 1) + 1 }
            : b
        );
      }

      showMessage(`Added “${book.title}” to cart`);
      return [...prevCart, { ...book, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    showMessage("Removed from cart");
    setCart((prevCart) => prevCart.filter((b) => b._id !== id));
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((b) =>
        b._id === id ? { ...b, quantity: (b.quantity || 1) + 1 } : b
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((b) =>
          b._id === id
            ? { ...b, quantity: Math.max((b.quantity || 1) - 1, 1) }
            : b
        )
        .filter((b) => b.quantity > 0)
    );
  };
 const clearCartLocally = () => setCart([]);

  //-------------------------------------------------------
  // Return Provider
  //-------------------------------------------------------
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        message,
        clearCartLocally,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
