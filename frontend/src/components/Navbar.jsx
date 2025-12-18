import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import "../components/Navbar.css";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useAuthState(auth);
  const { cart } = useCart();


  const hideWelcome = ["/login", "/signup"].includes(location.pathname);

  const totalItems = cart.reduce(
    (sum, b) => sum + (b.quantity || 1),
    0
  );

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  //  Trim email before "@"
  const username = user?.email ? user.email.split("@")[0] : "";

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#f8f8f8",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* LEFT SIDE */}
      <div className="leftbar">
        <Link to="/" style={{ marginRight: "30px", textDecoration: "none", color:"black"}}>
          Home
        </Link>

        <div className="dropdown">
          <span className="dropbtn">Catalogue</span>
          <div className="dropdown-content">
           <Link to="/catalogue">Browse All Books</Link>

            <Link to="/catalogue/fiction">Fiction</Link>
            <Link to="/catalogue/non-fiction">Non-Fiction</Link>
            <Link to="/catalogue/fantasy">Fantasy</Link>
            <Link to="/catalogue/mystery">Mystery</Link>
            <Link to="/catalogue/romance">Romance</Link>
             <Link to="/catalogue/history">History</Link>
          </div>
        </div>
        <Link to="/orders" style={{ marginLeft: "20px", textDecoration: "none", color:"black"}}>
          Order History
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>

        {/* ⭐ WELCOME TEXT (username only, no @gmail.com) */}
        {!hideWelcome && user && (
          <span style={{ fontSize: "15px", color: "#444" }}>
            Welcome, {username}
          </span>
        )}

        {/* CART ICON */}
        <Link
          to="/cart"
          style={{ position: "relative", textDecoration: "none" }}
        >
          <button className="icon-btn" title="Cart">🛒</button>

          {totalItems > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-6px",
                backgroundColor: "red",
                color: "white",
                borderRadius: "50%",
                fontSize: "0.75rem",
                padding: "2px 6px",
                lineHeight: 1,
              }}
            >
              {totalItems}
            </span>
          )}
        </Link>

        {/* LOGGED IN */}
        {!hideWelcome && user ? (
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#e63946",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        ) : (
          /* NOT LOGGED IN */
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button
              style={{
                backgroundColor: "#ffb223ff",
                color: "white",
                border: "none",
                padding: "6px 17px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
