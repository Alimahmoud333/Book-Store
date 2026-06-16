import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TITLE } from "../constant";

export default function MainLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isLandingPage = location.pathname === "/";

  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg shadow-sm"
        style={{
          background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
          padding: "0.75rem 1.5rem",
        }}>
        <div className="container-fluid">
          <Link
            className="navbar-brand fw-bold text-white"
            to="/"
            style={{ fontSize: "1.5rem", letterSpacing: "1px" }}>
            {TITLE}
          </Link>

          <button
            className="navbar-toggler text-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav">
            ☰
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link text-white mx-2" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white mx-2" to="/login">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white mx-2" to="/register">
                  Register
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {isLandingPage ? (
        <Outlet />
      ) : (
        <main
          className="container  mt-4">
          <Outlet />
        </main>
      )}

      {/* Footer */}
      <footer
        className="text-white mt-5 py-4"
        style={{
          background: "linear-gradient(90deg, #141e30, #243b55)",
        }}>
        <div className="container text-center">
          <h5 className="fw-bold">{TITLE} </h5>
          <p className="mb-0">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </footer>
    </>
  );
}
