import React from "react";
import { Link } from "react-router";

export default function NavBar({ totalCartItems }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo-link">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 10V5C16 2.79086 14.2091 1 12 1C9.79086 1 8 2.79086 8 5V10"
              stroke="#4f46e5"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect x="3" y="8" width="18" height="14" rx="4" fill="#4f46e5" />
            <path
              d="M9 13H15M12 10V16"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Nexus Mart
        </Link>
        <div className="nav-links">
          <Link to="/admin" className="admin-link">
            Admin Panel
          </Link>
          <Link to="/cart" className="cart-badge">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span>
              Cart: <span style={{ color: "#4f46e5" }}>{totalCartItems}</span>
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
