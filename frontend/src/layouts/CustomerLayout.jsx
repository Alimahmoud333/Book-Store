import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import { useToast } from "../context/ToastContext";
import { useState } from "react";
import { useCustomer } from "../context/CustomerContext";

export default function CustomerLayout() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  // Get cart from CustomerContext
  const { cart } = useCustomer();

  // Calculate total items in cart
  const cartCount =
    cart?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0;

  async function handleLogout() {
    // Optimistic logout: clear context and redirect immediately
    logout();
    navigate("/login");
    showToast("Logged out successfully", "success");

    // Fire API request in background
    try {
      await API.post("/logout");
    } catch (error) {
      console.error("Logout request failed", error);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)",
        display: "flex",
        flexDirection: "column",
      }}>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg shadow-lg"
        style={{
          background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
          padding: "1rem 2rem",
          fontSize: "1.1rem",
          fontWeight: "600",
          borderBottom: "2px solid rgba(255,255,255,0.2)",
        }}>
        <div className="container-fluid">
          <Link
            className="navbar-brand fw-bold text-white"
            to="/customer"
            style={{ fontSize: "1.6rem", letterSpacing: "1px" }}>
            BookStore
          </Link>

          {/* Toggle button for mobile */}
          <button
            className="navbar-toggler text-white"
            type="button"
            onClick={() => setDrawerOpen(!drawerOpen)}>
            ☰
          </button>

          {/* Drawer / Collapsible menu */}
          <div
            className={`collapse navbar-collapse ${drawerOpen ? "show" : ""}`}
            id="customerNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link
                  className="nav-link text-white mx-2"
                  to="/customer/categories"
                  onClick={() => setDrawerOpen(false)}>
                  Categories
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white mx-2"
                  to="/customer/books"
                  onClick={() => setDrawerOpen(false)}>
                  Books
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white mx-2"
                  to="/customer/authors"
                  onClick={() => setDrawerOpen(false)}>
                  Authors
                </Link>
              </li>
              <li className="nav-item position-relative">
                <Link
                  className="nav-link text-white mx-2"
                  to="/customer/cart"
                  onClick={() => setDrawerOpen(false)}>
                  Cart
                  {cartCount > 0 && (
                    <span
                      className="badge bg-danger position-absolute top-0 start-100 translate-middle"
                      style={{ fontSize: "0.75rem" }}>
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white mx-2"
                  to="/customer/orders"
                  onClick={() => setDrawerOpen(false)}>
                  Orders
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white mx-2"
                  to="/customer/store-locations"
                  onClick={() => setDrawerOpen(false)}>
                  Store Locations
                </Link>
              </li>

              {/* Logout Button */}
              {user && (
                <li className="nav-item">
                  <button
                    className="btn btn-danger btn-sm ms-3"
                    onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main
        className="container py-4 rounded mt-4 flex-grow-1"
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          color: "#fff",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
        }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer
        className="text-center py-3 mt-4"
        style={{
          background: "rgba(0,0,0,0.4)",
          color: "#ddd",
          fontSize: "0.9rem",
          borderTop: "1px solid rgba(255,255,255,0.2)",
        }}>
        © {new Date().getFullYear()} BookStore — All Rights Reserved
      </footer>
    </div>
  );
}
