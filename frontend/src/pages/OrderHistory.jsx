import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import axios from "axios";
import "../components/OrderHistory.css";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5001/api/orders/${user.uid}`
        );
        setOrders(res.data || []);

      } catch (err) {
        console.error("Error loading order history:", err);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  if (!user) return null;


  function handleReturn(){
    navigate(`/catalogue`);
  }

  return (
    <div className="history-container">
      <h2 className="history-title">Order History</h2>

      {orders.length === 0 ? (
        <p className="history-empty">No past orders found.</p>
      ) : (
        <div className="history-list">
          {orders.map((order) => (
            <div key={order._id} className="history-card">
              <div className="history-row">
                <span className="label">Order ID:</span>
                <span>#{order._id.slice(-6)}</span>
              </div>

              <div className="history-row">
                <span className="label">Date:</span>
                <span>{new Date(order.date).toLocaleString()}</span>
              </div>

              <div className="history-row">
                <span className="label">Total:</span>
                <span>${order.total.toFixed(2)}</span>
              </div>

              <div className="history-items">
                <span className="label">Items:</span>
                <ul>
                  {order.items.map((item) => (
                    <li key={item._id}>
                      {item.title} × {item.quantity}
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          ))}
           <button className="return-shopping" onClick={handleReturn}>Return to Shopping</button>

        </div>
        
      )}
    </div>
  );
}
