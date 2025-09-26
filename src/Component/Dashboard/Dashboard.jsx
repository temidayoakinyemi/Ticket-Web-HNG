import React from "react";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("ticketapp_session"));

  const handleLogout = () => {
    localStorage.removeItem("ticketapp_session");
    window.dispatchEvent(new Event("storage"));
    navigate("/Signup");
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="dashboard-content">
        <h2>Welcome, {user?.name || "User"} 👋</h2>

        <div className="stats-section">
          <div className="stat-card">
            <h3>Open Tickets</h3>
            <p>12</p>
          </div>
          <div className="stat-card">
            <h3>In Progress</h3>
            <p>5</p>
          </div>
          <div className="stat-card">
            <h3>Closed</h3>
            <p>8</p>
          </div>
        </div>

        <div className="recent-section">
          <h3>Recent Tickets</h3>
          <table className="ticket-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1024</td>
                <td>Payment Issue</td>
                <td>
                  <span className="status open">Open</span>
                </td>
                <td>Oct 20, 2025</td>
              </tr>
              <tr>
                <td>#1019</td>
                <td>Login Not Working</td>
                <td>
                  <span className="status progress">In Progress</span>
                </td>
                <td>Oct 18, 2025</td>
              </tr>
              <tr>
                <td>#1008</td>
                <td>Refund Request</td>
                <td>
                  <span className="status closed">Closed</span>
                </td>
                <td>Oct 15, 2025</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="btn-section">
          <button onClick={() => navigate("/tickets")} className="manage-btn">
            Manage Tickets
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
