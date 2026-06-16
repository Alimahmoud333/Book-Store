import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import BookAliCard from "../../../components/BookAliCard";
import { IMAGE_URL } from "../../../constant";


export default function BooksPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();

  const [books, setBooks] = useState(customer.books || []);
  const [pagination, setPagination] = useState({});
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [page, setPage] = useState(1);

  async function getBooks() {
    try {
      const res = await API.get("/customer/books", { params: { page } });
      localStorage.setItem("books", JSON.stringify(res.data.data));
      setBooks(res.data.data);
      setPagination(res.data);
      if (page === 1) {
        dispatch({ type: "SET_BOOKS", payload: res.data.data });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getCategories() {
    try {
      const res = await API.get("/customer/categories");
      dispatch({ type: "SET_CATEGORIES", payload: res.data.data });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    const localBooks = localStorage.getItem("books");
    if (localBooks && !customer.books.length) {
      setBooks(JSON.parse(localBooks));
    } else if (customer.books.length) {
      setBooks(customer.books);
    }
    getBooks();
  }, [page]);

  useEffect(() => {
    if (!customer.categories.length) {
      getCategories();
    }
  }, []);

  useEffect(() => {
    const localBooks = localStorage.getItem("books");
    if (localBooks) {
      let filtered = JSON.parse(localBooks);
      if (search) {
        filtered = filtered.filter((b) =>
          b.title.toLowerCase().includes(search.toLowerCase()),
        );
      }
      if (categoryId) {
        filtered = filtered.filter((b) => b.category?.id == categoryId);
      }
      setBooks(filtered);
    }
  }, [search, categoryId]);

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2 className="fw-bold text-warning">Books Collection</h2>
        <p className="text-light">Browse and discover your next read</p>
      </div>

      <div
        className="card border-0 shadow-lg rounded-4 mb-4"
        style={{ backgroundColor: "#2b2b2b" }}>
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-md-6">
              <div className="input-group input-group-lg">
                <input
                  type="text"
                  className="form-control text-white"
                  placeholder="Search books..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    borderTopLeftRadius: "12px",
                    borderBottomLeftRadius: "12px",
                    background: "linear-gradient(90deg,#667eea,#764ba2)",
                    color: "#fff",
                  }}
                />
              </div>
            </div>
            <div className="col-md-4">
              <select
                className="form-select form-select-lg text-white"
                style={{
                  background: "linear-gradient(90deg,#667eea,#764ba2)",
                  color: "#fff",
                  borderRadius: "12px",
                  appearance: "none",
                  paddingRight: "2.5rem",
                  backgroundImage:
                    "url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 16 16'%3E%3Cpath d='M1.5 5.5l6.5 6.5 6.5-6.5H1.5z'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 1rem center",
                  backgroundSize: "1rem",
                }}
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}>
                <option
                  value=""
                  style={{ background: "#667eea", color: "#fff" }}>
                  All Categories
                </option>
                {customer.categories.map((cat) => (
                  <option
                    key={cat.id}
                    value={cat.id}
                    style={{ background: "#667eea", color: "#fff" }}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {books.map((book) => (
          <div key={book.id} className="col-md-4 col-lg-3">
            <BookAliCard
              image={book.image ? `${IMAGE_URL}${book.image}` : null}
              title={book.title}
              subtitle={book.author?.name}
              link={`/customer/books/${book.id}`}
              buttonText="View Details"
            />
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center gap-3 mt-5">
        <button
          disabled={!pagination.prev_page_url}
          className="btn fw-bold"
          style={{
            background: "linear-gradient(90deg,#667eea,#764ba2)",
            color: "#fff",
            borderRadius: "8px",
          }}
          onClick={() => setPage((prev) => prev - 1)}>
          Previous
        </button>
        <button
          disabled={!pagination.next_page_url}
          className="btn fw-bold"
          style={{
            background: "linear-gradient(90deg,#ff6a00,#ee0979)",
            color: "#fff",
            borderRadius: "8px",
          }}
          onClick={() => setPage((prev) => prev + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
