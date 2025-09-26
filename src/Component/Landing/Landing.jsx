import React from "react";
import "./Landing.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <Navbar />
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to TicketWeb</h1>
          <p className="hero-subtitle">
            Manage your tickets easily — create, track, and resolve support
            requests with ease.
          </p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => navigate("/signup")}>
              Get Started
            </button>
            <button
              className="btn secondary"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>
        <div className="decor-circle"></div>
        <svg
          className="wave"
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#E3F2FD"
            d="M0,192L48,186.7C96,181,192,171,288,165.3C384,160,480,160,576,181.3C672,203,768,245,864,250.7C960,256,1056,224,1152,213.3C1248,203,1344,213,1392,218.7L1440,224V320H0Z"
          ></path>
        </svg>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Fast Ticket Creation</h3>
          <p>Open new tickets instantly with our simple, user-friendly form.</p>
        </div>
        <div className="feature-card">
          <h3>Track Progress</h3>
          <p>Stay updated on the status of your tickets in real time.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Login</h3>
          <p>
            Your session is protected and managed safely using localStorage
            tokens.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Landing;
