import { Link } from "react-router-dom";

export default function LandingPage() {
  const featuredBooks = [
    {
      id: 1,
      title: "Clean Code",
      author: "Robert Martin",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section
        className="text-white d-flex align-items-center"
        style={{
          minHeight: "100vh",
          background: `
            linear-gradient(rgba(15,32,39,0.8), rgba(32,58,67,0.8)),
            url("https://images.unsplash.com/photo-1507842217343-583bb7270b66")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <div className="container text-start">
          <h1 className="fw-bold mb-4" style={{ fontSize: "3.5rem" }}>
            Discover Your{" "}
            <span
              style={{
                background: "linear-gradient(90deg,#ff6a00,#ee0979)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
              Next Favorite Book
            </span>
          </h1>

          <p className="lead mb-4">
            Thousands of books, trusted authors, secure ordering, wishlist and
            fast delivery.
          </p>

          <div className="d-flex gap-3 flex-wrap">
            <Link
              to="/register"
              className="btn btn-lg fw-bold"
              style={{
                background: "linear-gradient(90deg,#667eea,#764ba2)",
                color: "#fff",
                borderRadius: "8px",
              }}>
              Start Shopping
            </Link>
            <Link
              to="/login"
              className="btn btn-outline-light btn-lg fw-bold"
              style={{ borderRadius: "8px" }}>
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="py-5 bg-warning-subtle">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Featured Books</h2>
            <p className="text-muted">Most Popular Books This Month</p>
          </div>

          <div className="row g-4">
            {featuredBooks.map((book) => (
              <div key={book.id} className="col-lg-4">
                <div className="card border-0 shadow-lg h-100 rounded-4">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="card-img-top rounded-top-4"
                    style={{ height: "280px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">{book.title}</h5>
                    <p className="text-muted">{book.author}</p>
                    <Link
                      to={`/details`}
                      className="btn fw-bold"
                      style={{
                        background: "linear-gradient(90deg,#11998e,#38ef7d)",
                        color: "#fff",
                        borderRadius: "6px",
                      }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
