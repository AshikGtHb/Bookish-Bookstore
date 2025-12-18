import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../components/Confirmation.css";

export default function ConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const orderId = location.state?.orderId;
  const total = location.state?.total;

  // If loaded directly without state, redirect back to home
  if (!orderId) {
    navigate("/");
    return null;
  }

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">

        <h1 className="confirmation-title">Order Confirmed</h1>

        <p className="confirmation-message">
          Thank you for your purchase! Your order has been successfully placed.
        </p>

        <div className="confirmation-details">
          <p><strong>Order Number:</strong> #{orderId}</p>
          <p><strong>Total Paid:</strong> ${total.toFixed(2)}</p>
        </div>

        <div className="confirmation-actions">
          <button 
            className="confirm-btn" 
            onClick={() => navigate("/orders")}
          >
            View Order History
          </button>

          <button 
            className="confirm-btn secondary" 
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
}
