import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import { useToast } from "../context/ToastContext";

export default function FinanceLayout() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { path: "/finance/dashboard", label: "Dashboard" },
    { path: "/finance/payments", label: "Payments" },
    { path: "/finance/orders", label: "Orders" },
  ];

  async function handleLogout() {
    logout();
    navigate("/login");
    showToast("Logged out successfully", "success");

    try {
      await API.post("/logout");
    } catch (error) {
      console.error("Logout request failed", error);
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <div
        className={`text-white p-3 ${drawerOpen ? "d-block" : "d-none d-md-block"}`}
        style={{
          width: "250px",
          minHeight: "100vh",
          background: "linear-gradient(180deg, #0f2027, #203a43, #2c5364)",
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 1000,
          transition: "0.3s",
        }}>
        <h4 className="fw-bold mb-4">Finance Panel</h4>
        <ul className="nav flex-column">
          {navItems.map((item) => (
            <li key={item.path} className="nav-item mb-2">
              <Link
                to={item.path}
                className={`nav-link text-white ${
                  location.pathname === item.path
                    ? "fw-bold bg-primary rounded px-2"
                    : ""
                }`}
                onClick={() => setDrawerOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {user && (
          <button className="btn btn-danger mt-3 w-100" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      {/* Main Content */}
      <div
        className="flex-grow-1"
        style={{
          marginLeft: "250px", // always offset sidebar on desktop
          width: "100%",
          transition: "margin-left 0.3s",
        }}>
        {/* Navbar */}
        <nav
          className="navbar shadow-sm px-3"
          style={{
            background: "linear-gradient(90deg, #141e30, #243b55)",
          }}>
          <button
            className="btn btn-outline-light d-md-none"
            onClick={() => setDrawerOpen(!drawerOpen)}>
            ☰
          </button>
          <span className="ms-auto fw-bold text-white">Finance Panel</span>
        </nav>

        {/* Page Content */}
        <main
          className="p-4"
          style={{
            background: "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)",
            color: "#fff",
            minHeight: "100vh",
          }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
