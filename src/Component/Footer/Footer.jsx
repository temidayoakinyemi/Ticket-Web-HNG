import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {new Date().getFullYear()} TicketWebApp. All rights reserved.
        </p>
        <p className="footer-credit">
          Built with 💙 by Temidayo — HNG Internship Stage 2
        </p>
      </div>
    </footer>
  );
}

export default Footer;
