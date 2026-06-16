import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import { useToast } from "../context/ToastContext";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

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
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <aside
        className={`text-white p-3 ${collapsed ? "d-none d-md-block" : ""}`}
        style={{
          width: collapsed ? "80px" : "250px",
          transition: "0.3s",
          background: "linear-gradient(180deg, #0f2027, #203a43, #2c5364)",
          position: "fixed",
          height: "100%",
          zIndex: 1000,
        }}>
        <h4 className="mb-4 fw-bold">Admin</h4>
        <nav className="nav flex-column">
          <Link to="/admin/dashboard" className="nav-link text-white">
            Dashboard
          </Link>
          <Link to="/admin/books" className="nav-link text-white">
            Books
          </Link>
          <Link to="/admin/categories" className="nav-link text-white">
            Categories
          </Link>
          <Link to="/admin/authors" className="nav-link text-white">
            Authors
          </Link>
          <Link to="/admin/users" className="nav-link text-white">
            Users
          </Link>
          <Link to="/admin/orders" className="nav-link text-white">
            Orders
          </Link>
          <Link to="/admin/store-locations" className="nav-link text-white">
            Store Locations
          </Link>
          <Link to="/admin/ratings" className="nav-link text-white">
            Ratings
          </Link>

          {/* Logout Button */}
          {user && (
            <button className="btn btn-danger mt-3" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <div
        className="flex-grow-1"
        style={{
          marginLeft: collapsed ? "80px" : "250px",
          transition: "0.3s",
        }}>
        {/* NAVBAR */}
        <nav
          className="navbar shadow-sm px-3"
          style={{
            background: "linear-gradient(90deg, #141e30, #243b55)",
          }}>
          {/* زر التوجل يظهر فقط على الشاشات الصغيرة */}
          <button
            className="btn btn-outline-light d-md-none"
            onClick={() => setCollapsed(!collapsed)}>
            ☰
          </button>

          <span className="ms-auto fw-bold text-white">Admin Panel</span>
        </nav>

        {/* PAGE CONTENT */}
        <main
          className="p-4 bg-dark bg-opacity-75 text-white"
          style={{ minHeight: "100vh" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
