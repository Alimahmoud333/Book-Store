import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCustomer } from "../../../context/CustomerContext";
import API from "../../../api/axios";
import { IMAGE_URL } from "../../../constant";



export default function AuthorDetailsPage() {
  const { id } = useParams();
  const { authors } = useCustomer();

  const cachedAuthor = authors.find((a) => a.id == id) || null;
  const [author, setAuthor] = useState(cachedAuthor);

  useEffect(() => {
    async function fetchAuthor() {
      try {
        const res = await API.get(`/customer/authors/${id}`);
        setAuthor(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    if (!cachedAuthor) fetchAuthor();
  }, [id]);

  if (!author) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center">Author Not Found</div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div
        className="card border-0 shadow-lg mb-5 rounded-4"
        style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
        <div className="card-body d-flex flex-column flex-md-row gap-4 align-items-center">
          <img
            src={
              author.image
                ? `${IMAGE_URL}${author.image}`
                : "https://placehold.co/200x200"
            }
            alt={author.name}
            className="rounded-circle shadow-sm"
            style={{
              width: "160px",
              height: "160px",
              objectFit: "cover",
              border: "4px solid gold",
            }}
          />
          <div>
            <h2 className="fw-bold mb-2">{author.name}</h2>
            <p className="text-light mb-1">
              Born: {author.birthdate || "Unknown"} | Died:{" "}
              {author.deathdate || "Still alive"}
            </p>
            <p className="text-secondary mb-3">Age: {author.age || "N/A"}</p>
            <div
              className="p-3 border rounded"
              style={{ backgroundColor: "#1c1c1c", color: "#fff" }}>
              <h6 className="fw-bold mb-2">Biography</h6>
              <p className="mb-0">{author.bio || "No biography available"}</p>
            </div>
          </div>
        </div>
      </div>

      <h4 className="fw-bold mb-4 text-warning">Books by {author.name}</h4>
      <div className="row g-4">
        {author.books?.map((book) => (
          <div key={book.id} className="col-md-4 col-lg-3">
            <div
              className="card h-100 shadow-lg border-0 rounded-4"
              style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
              <img
                src={
                  book.image
                    ? `${IMAGE_URL}${book.image}`
                    : "https://placehold.co/600x400"
                }
                className="card-img-top rounded-top-4"
                style={{
                  height: "250px",
                  objectFit: "cover",
                  borderBottom: "3px solid gold",
                }}
                alt={book.title}
              />
              <div className="card-body text-center">
                <h5 className="fw-bold mb-2">{book.title}</h5>
                <p className="text-light small mb-1">{book.category?.name}</p>
                <h6 className="text-success fw-bold">${book.price}</h6>
              </div>
              <div className="card-footer border-0">
                <Link
                  to={`/customer/books/${book.id}`}
                  className="btn w-100 fw-bold"
                  style={{
                    background: "linear-gradient(90deg,#b8860b,#ffd700)",
                    color: "#fff",
                    borderRadius: "6px",
                  }}>
                  View Book
                </Link>
              </div>
            </div>
          </div>
        ))}
        {author.books?.length === 0 && (
          <div className="text-center text-muted">No books found</div>
        )}
      </div>
    </div>
  );
}
