import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signOut} from "firebase/auth";
import { auth } from "../firebase";
import "../components/Auth.css";
import  "../components/Navbar";
import "../components/CataloguePage.css"


export default function Signup({ onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [redirectToLogin, setRedirectToLogin] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      setMessage("✅ Account created successfully! Redirecting to login...");
      await signOut(auth);
      // Wait 1.5 seconds, then go back to login page
      setTimeout(() => {
        setRedirectToLogin(true);
      }, 1500);
    } catch (err) {
      setMessage("❌ " + err.message);
    }

  };

  // if redirect triggered → go to login
  if (redirectToLogin) {
    navigate("/login");
    
    return null;
  }

  return (
    <div className="auth-page">
      <div className="container">
      <img src="../../assets/booklogo.jpeg" alt="Book Logo" className="logo-img" />

        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="signup-btn">
            Create Account
          </button>

          
        </form>


        {message && (
          <p
            className={
              message.startsWith("✅") ? "message-success" : "message-error"
            }
          >
            {message}
          </p>
        )}

      
        <p style={{ marginTop: "20px", fontSize: "15px" }}>
          Have an account?{" "}
          <Link to="/login" className="link-text" style={{ textDecoration: "none" }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
