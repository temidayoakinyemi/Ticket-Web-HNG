import React, { useState, useEffect } from "react";
import "./TicketManagement.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

function TicketManagement() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    status: "open",
    description: "",
  });
  const [isEditing, setIsEditing] = useState(false);

 
  useEffect(() => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(storedTickets);
  }, []);

  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Title is required!");
      return;
    }

    if (!["open", "in_progress", "closed"].includes(form.status)) {
      alert("Status must be open, in_progress, or closed!");
      return;
    }

    if (isEditing) {
      setTickets(
        tickets.map((ticket) =>
          ticket.id === form.id ? { ...form, id: form.id } : ticket
        )
      );
      setIsEditing(false);
    } else {
      const newTicket = {
        id: Date.now(),
        ...form,
      };
      setTickets([...tickets, newTicket]);
    }

    setForm({ id: null, title: "", status: "open", description: "" });
  };

  const handleEdit = (ticket) => {
    setForm(ticket);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      setTickets(tickets.filter((ticket) => ticket.id !== id));
    }
  };

  return (
    <div className="ticket-page">
      <Navbar />
      <div className="ticket-container">
        <h2>Ticket Management</h2>

        <form className="ticket-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter Ticket Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <select name="status" value={form.status} onChange={handleChange}>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>

          <textarea
            name="description"
            placeholder="Ticket Description (optional)"
            value={form.description}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="submit-btn">
            {isEditing ? "Update Ticket" : "Add Ticket"}
          </button>
        </form>

        <div className="ticket-list">
          {tickets.length === 0 ? (
            <p className="empty-msg">No tickets available yet.</p>
          ) : (
            tickets.map((ticket) => (
              <div className="ticket-card" key={ticket.id}>
                <h3>{ticket.title}</h3>
                <p className="desc">{ticket.description || "No description"}</p>
                <span className={`status-tag ${ticket.status}`}>
                  {ticket.status.replace("_", " ")}
                </span>

                <div className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(ticket)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(ticket.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default TicketManagement;
