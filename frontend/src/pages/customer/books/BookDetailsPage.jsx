import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";
import { IMAGE_URL } from "../../../constant";


export default function BookDetailsPage() {
  const { id } = useParams();
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();

  const cachedBook = customer.books.find((b) => b.id == id) || null;
  const [book, setBook] = useState(cachedBook);
  const [loading, setLoading] = useState(!cachedBook);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);

  async function getBook() {
    try {
      const res = await API.get(`/customer/books/${id}`);
      setBook(res.data);
    } catch (error) {
      showToast("Failed to load book", "danger");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBook();
    const alreadyInCart = customer.cart.some((item) => item.book?.id == id);
    if (alreadyInCart) {
      setAdded(true);
    }
  }, [id, customer.cart]);

  async function addToCart() {
    if (!book || book.stock <= 0) {
      showToast("Book is out of stock", "warning");
      return;
    }
    if (added) {
      showToast("You already added this book to cart", "warning");
      return;
    }
    try {
      setAdding(true);
      await API.post("/customer/cart/add", {
        book_id: book.id,
        quantity,
      });
      showToast("Added to cart successfully", "success");
      await getBook();
      await loadCart();
      setQuantity(1);
      setAdded(true);
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to add to cart",
        "danger",
      );
    } finally {
      setAdding(false);
    }
  }

  async function loadCart() {
    try {
      const res = await API.get("/customer/cart");
      dispatch({
        type: "SET_CART",
        payload: res.data.cart?.items || [],
      });
    } catch {}
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Book not found</div>
      </div>
    );
  }

  const averageRating =
    book.ratings?.length > 0
      ? (
          book.ratings.reduce((sum, rating) => sum + rating.rating, 0) /
          book.ratings.length
        ).toFixed(1)
      : 0;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        style={{ color: i < rating ? "#ffc107" : "#e4e5e9", fontSize: "18px" }}>
        ★
      </span>
    ));
  };

  return (
    <div className="container py-4">
      <div className="row g-4 align-items-stretch">
        <div className="col-lg-4">
          <div
            className="card shadow-lg border-0 h-100"
            style={{ backgroundColor: "#1c1c1c" }}>
            <img
              src={
                book.image
                  ? `${IMAGE_URL}${book.image}`
                  : "https://placehold.co/600x800"
              }
              alt={book.title}
              className="img-fluid rounded-top"
              style={{
                objectFit: "cover",
                height: "100%",
                border: "4px solid gold",
                borderRadius: "8px",
              }}
            />
          </div>
        </div>

        <div className="col-lg-8">
          <div
            className="card shadow-lg border-0 h-100"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body p-4">
              <h2 className="fw-bold mb-3">{book.title}</h2>
              <div className="mb-3">
                <span className="badge bg-light text-dark me-2">
                  {book.category?.name}
                </span>
                <span className="badge bg-light text-dark">
                  {book.author?.name}
                </span>
              </div>
              <h3 className="text-success mb-3">${book.price}</h3>
              <p className="text-muted">{book.description}</p>
              <hr />
              <div className="row mb-4">
                <div className="col-md-4">
                  <strong>Stock</strong>
                  <p>{book.stock}</p>
                </div>
                <div className="col-md-4">
                  <strong>Average Rating</strong>
                  <div>{renderStars(Math.round(averageRating))}</div>
                </div>
              </div>
              {!added && (
                <div className="d-flex gap-3">
                  <input
                    type="number"
                    min="1"
                    max={book.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="form-control"
                    style={{ width: "120px" }}
                    disabled={book.stock === 0 || adding}
                  />
                  <button
                    className="btn fw-bold"
                    style={{
                      background: "linear-gradient(90deg,#b8860b,#ffd700)",
                      color: "#fff",
                    }}
                    onClick={addToCart}
                    disabled={book.stock === 0 || adding}>
                    {adding ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Adding...
                      </>
                    ) : book.stock === 0 ? (
                      "Out of Stock"
                    ) : (
                      "Add To Cart"
                    )}
                  </button>
                </div>
              )}
              {added && (
                <div className="alert alert-info mt-3">Added to cart</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className="card shadow-lg border-0 mt-4"
        style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
        <div className="card-body">
          <h4 className="fw-bold mb-4">Customer Reviews</h4>
          {book.ratings?.length === 0 && (
            <div className="alert alert-light">No reviews yet.</div>
          )}
          {book.ratings?.map((rating) => (
            <div key={rating.id} className="border-bottom pb-3 mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <strong>{rating.user?.name}</strong>
                <div>{renderStars(rating.rating)}</div>
              </div>
              <p className="text-muted mb-0 mt-2">{rating.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
