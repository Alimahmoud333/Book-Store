import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container">
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{
          minHeight: "80vh",
        }}>
        <h1
          className="fw-bold text-primary"
          style={{
            fontSize: "120px",
          }}>
          404
        </h1>

        <h3>Page Not Found</h3>

        <p className="text-muted">
          The page you are looking for does not exist.
        </p>

        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
}
