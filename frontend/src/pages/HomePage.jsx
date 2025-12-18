import "../components/HomePage.css";
import { Link } from "react-router-dom";
import React from 'react';
// ===== Import local image assets (place these inside src/assets) =====
import heroImg from "../../assets/hero-books.jpg";
import fictionImg from "../../assets/category-fiction.jpg";
import nonfictionImg from "../../assets/category-nonfiction.jpg";
import scifiImg from "../../assets/category-scifi.jpg";
import mysteryImg from "../../assets/category-mystery.jpg";
import romanceImg from "../../assets/category-romance.jpg";
import selfhelpImg from "../../assets/category-selfhelp.jpg";
import Topbar from "../components/Topbar";
import Navbar from "../components/Navbar";

export default function HomePage() {
  const categories = [
    { name: "Fiction", img: fictionImg, link: "/catalogue/fiction" },
    { name: "Non-Fiction", img: nonfictionImg, link: "/catalogue/non-fiction" },
    { name: "Fantasy", img: scifiImg, link: "/catalogue/fantasy" },
    { name: "Mystery", img: mysteryImg, link: "/catalogue/mystery"},
    { name: "Romance", img: romanceImg, link: "/catalogue/romance" },
    { name: "Self-Help", img: selfhelpImg, link: "/catalogue/self-help" },
  ];

  return (
    <div className="bookstore-home">
    
      {/* ===== Top Bar ===== */}
     <Topbar />

      {/* ===== Hero Section ===== */}
      <div className="container hero">
        <div className="hero-card">
          <h1 className="hero-title">Discover Your Next Favorite Book</h1>
          <p className="hero-text">
            Browse curated collections, new releases, and bestsellers across every genre.
            Enjoy fast checkout and a delightful reading journey.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/catalogue">
              Explore All Books
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={heroImg}
            alt="Stack of books with reading lamp"
            className="hero-image"
          />
        </div>
      </div>

      {/* ===== Category Grid ===== */}
      <div className="container">
        <h3 className="section-title">Explore by Category</h3>
        <div className="category-grid">
          {categories.map((cat) => (
            <div className="category-card" key={cat.name}>
              <div className="category-thumb">
                <img src={cat.img} alt={cat.name} className="category-image" />
              </div>
              <div className="category-meta">
                <div className="category-name">{cat.name}</div>
                <Link className="category-link" to={cat.link}>
                  Shop now →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <h3>Bookstore</h3>
            <p>123 Main Street, City</p>
            <p>State / Province, Country</p>
          </div>

          <div className="footer-col">
            <h4>Discover</h4>
            <Link to="/catalogue">All Books</Link>
            <Link to="/bestsellers">Bestsellers</Link>
            <Link to="/new">New Releases</Link>
          </div>

          <div className="footer-col">
            <h4>Help</h4>
            <Link to="/shipping">Shipping</Link>
            <Link to="/returns">Returns</Link>
            <Link to="/support">Support</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

