import React, { useState, useEffect } from "react";
import "../components/checkout.css";
import { useCart } from "../context/CartContext"; 
import { auth } from "../firebase";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../services/orderService";
export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { clearCartLocally } = useCart();

  const user = auth.currentUser;

  // ------------------------------
  // SHIPPING INFO (with saved address auto-fill)
  // ------------------------------
  const [address, setAddress] = useState({
    fullName: "",
    street: "",
    city: "",
    postal: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("savedAddress");
    if (saved) {
      setAddress(JSON.parse(saved));
    }
  }, []);

  // ------------------------------
  // PAYMENT INFO
  // ------------------------------
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [errors, setErrors] = useState({});

  // Credit card formatting + validation
  const handleCardNumber = (e) => {
    let v = e.target.value.replace(/\D/g, "");
    v = v.substring(0, 16); 
    let spaced = v.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(spaced);
  };

  // Auto-slash expiry
  const handleExpiry = (e) => {
    let v = e.target.value.replace(/\D/g, "");
    if (v.length > 4) v = v.slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    setExpiry(v);
  };

  const validateInputs = () => {
    let temp = {};

    // Address validation
    if (!address.fullName) temp.fullName = "Name required";
    if (!address.street) temp.street = "Street required";
    if (!address.city) temp.city = "City required";
    if (!address.postal) temp.postal = "Postal code required";

    // Card validation (Visa = 4…, Mastercard = 5…)
    const rawCard = cardNumber.replace(/\s/g, "");
    if (rawCard.length !== 16) temp.cardNumber = "Invalid card number";
    if (!(rawCard.startsWith("4") || rawCard.startsWith("5")))
      temp.cardNumber = "Only Visa or Mastercard allowed (Visa starts with 4, Mastercard starts with 5";

    // Expiry
    if (!/^\d{2}\/\d{2}$/.test(expiry)) temp.expiry = "Invalid expiry";
    else {
      const m = parseInt(expiry.slice(0, 2));
      if (m < 1 || m > 12) temp.expiry = "Invalid month";
    }

    // CVV
    if (cvv.length !== 3) temp.cvv = "Invalid CVV";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // ------------------------------
  // ORDER TOTALS
  // ------------------------------
  const subtotal = cart.reduce(
    (sum, b) => sum + (b.price || 0) * (b.quantity || 1),
    0
  );
  const shipping = cart.length > 0 ? 5 : 0;
  const discount = 0;
  const tax = +(subtotal * 0.13).toFixed(2);
  const total = +(subtotal + shipping + tax - discount).toFixed(2);

  // ------------------------------
  // PLACE ORDER
  // ------------------------------
  const placeOrder = async () => {
    if (!validateInputs()) return;

    // Save address
    localStorage.setItem("savedAddress", JSON.stringify(address));
      console.log("Place Order reached");
    const order = {
      userId: user.uid,
      items: cart,
      total,
      date: new Date().toISOString(),
      shippingAddress: address,
      paymentMethod: "Credit Card",
    };

    try {
      // 1. Create order in DB
      await createOrder(order);

      // 2. Clear cart in DB
      await axios.delete(`http://localhost:5001/api/cart/clear/${encodeURIComponent(user.email)}`);
      clearCartLocally();

      // 3. Redirect to confirmation page
      navigate("/confirmation", {
        state: {
          orderId: Math.floor(Math.random() * 900000) + 100000,
          total,
        },
      });
    } catch (err) {
      console.log("Order error:", err.response?.data || err.message || err);
      alert("Order failed. Try again.");
    }
  };

  return (
    <div className="checkout-container">
      
      {/* LEFT */}
      <div className="checkout-left">

        {/* SHIPPING */}
        <div className="checkout-section">
          <h2>Shipping Information</h2>

          <input
            className="checkout-input"
            placeholder="Full Name"
            value={address.fullName}
            onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
          />
          {errors.fullName && <p className="err">{errors.fullName}</p>}

          <input
            className="checkout-input"
            placeholder="Street Address"
            value={address.street}
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
          />
          {errors.street && <p className="err">{errors.street}</p>}

          <input
            className="checkout-input"
            placeholder="City"
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
          />
          {errors.city && <p className="err">{errors.city}</p>}

          <input
            className="checkout-input"
            placeholder="Postal Code"
            value={address.postal}
            onChange={(e) => setAddress({ ...address, postal: e.target.value })}
          />
          {errors.postal && <p className="err">{errors.postal}</p>}
        </div>

        {/* PAYMENT */}
        <div className="checkout-section">
          <h2>Payment Details</h2>

          {/* Card number */}
          <input
            className="checkout-input"
            placeholder="Card Number"
            value={cardNumber}
            onChange={handleCardNumber}
            maxLength={19}
          />
          {errors.cardNumber && <p className="err">{errors.cardNumber}</p>}

          {/* Expiry */}
          <input
            className="checkout-input"
            placeholder="MM/YY"
            value={expiry}
            onChange={handleExpiry}
            maxLength={5}
          />
          {errors.expiry && <p className="err">{errors.expiry}</p>}

          {/* CVV */}
          <input
            className="checkout-input"
            placeholder="CVV"
            maxLength={3}
            value={cvv}
            onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
          />
          {errors.cvv && <p className="err">{errors.cvv}</p>}
        </div>
      </div>

      {/* RIGHT */}
      <div className="checkout-right">
        <div className="checkout-section">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <hr />

          <div className="summary-row total-row">
            <strong>Total</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </div>

        <button className="place-order-button" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}
