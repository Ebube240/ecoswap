import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Authentication/Authcontext";
import "./Navbar.css";


// links based on login status
const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/"); // send user home when they logout
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">EcoSwap</Link>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>

        {!currentUser && (
          <>
            <Link to="/login" className="nav-item">Login</Link>
            <Link to="/signup" className="nav-item">Sign Up</Link>
          </>
        )}

        {currentUser && (
          <>
            <Link to="/add" className="nav-item">Add Item</Link>
            <Link to="/profile" className="nav-item">Profile</Link>
            <button onClick={handleLogout} className="nav-item nav-button">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};


export default Navbar;

