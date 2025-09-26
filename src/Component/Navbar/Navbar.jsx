import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUserShield,
  FaClipboardList,
  FaSignInAlt,
  FaUserPlus,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Ticket<span>Web</span>
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
            onClick={closeMenu}
          >
            <FaHome /> Home
          </Link>

          <Link
            to="/dashboard"
            className={location.pathname === "/dashboard" ? "active" : ""}
            onClick={closeMenu}
          >
            <FaUserShield /> Dashboard
          </Link>

          <Link
            to="/tickets"
            className={location.pathname === "/tickets" ? "active" : ""}
            onClick={closeMenu}
          >
            <FaClipboardList /> Tickets
          </Link>

          <Link
            to="/login"
            className={location.pathname === "/login" ? "active" : ""}
            onClick={closeMenu}
          >
            <FaSignInAlt /> Login
          </Link>

          <Link
            to="/signup"
            className={location.pathname === "/signup" ? "active" : ""}
            onClick={closeMenu}
          >
            <FaUserPlus /> Signup
          </Link>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
