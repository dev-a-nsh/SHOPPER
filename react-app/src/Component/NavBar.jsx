import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Navbar.css";

export default function Navbar({ username }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span>SHOPPER</span>
      </div>
      <div className="navbar-links">
        <Link to="/product">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/help">Help & Support</Link>
        <Link to="/settings">Settings</Link>
      </div>
      <div className="navbar-right">
        <span>👋 Welcome, {username}</span>
      </div>
    </nav>
  );
}
