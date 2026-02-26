import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

import { useState, useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import Buildings from "./pages/Buildings";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Labs from "./pages/Labs";
import Footer from "./pages/Footer";

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>

      {/* ================= NAVBAR ================= */}
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">🏫 Campus Guide</span>

        <div>

          {/* ALWAYS VISIBLE */}
          <Link className="btn btn-outline-light me-2" to="/">
            Dashboard
          </Link>

          {/* SHOW ONLY AFTER LOGIN */}
          {user && (
            <>
              <Link
                className="btn btn-outline-light me-2"
                to="/buildings"
              >
                Buildings
              </Link>

              <Link
                className="btn btn-outline-light me-3"
                to="/events"
              >
                Events
              </Link>

              <Link className="btn btn-outline-light me-2" to="/labs">
              Labs</Link>

            </>
          )}

          {/* LOGIN / LOGOUT */}
          {!user ? (
            <Link className="btn btn-success" to="/login">
              Login
            </Link>
          ) : (
            <>
              <span className="text-white me-2">
                👤 {user.username}
              </span>

              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* ================= ROUTES ================= */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/buildings" element={<Buildings user={user} />} />
        <Route path="/events" element={<Events user={user} />} />
        <Route path="/labs" element={<Labs user={user} />} />

      </Routes>
          <Footer />
    </Router>
  );
}

export default App;
