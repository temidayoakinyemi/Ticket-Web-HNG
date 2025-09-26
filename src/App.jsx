import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Landing from "./Component/Landing/Landing";
import Signup from "./Component/Signup/Signup";

import Dashboard from "./Component/Dashboard/Dashboard";
import TicketManagement from "./Component/TicketManagement/TicketManagement";
import Login from "./Component/LOGIN/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("ticketapp_session")
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem("ticketapp_session"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/signup" />}
        />
        <Route
          path="/tickets"
          element={
            isLoggedIn ? <TicketManagement /> : <Navigate to="/signup" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
