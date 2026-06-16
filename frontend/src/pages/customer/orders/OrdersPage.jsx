import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";

export default function OrdersPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();

  const [orders, setOrders] = useState(customer.orders || []);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [form, setForm] = useState({
    book_id: "",
    order_id: "",
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    const localOrders = localStorage.getItem("customer_orders");
    if (localOrders && !customer.orders.length) {
      const parsed = JSON.parse(localOrders);
      setOrders(parsed);
      dispatch({ type: "SET_ORDERS", payload: parsed });
    }
    loadOrders();
    const interval = setInterval(() => {
      loadOrders();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  async function loadOrders() {
    try {
      const res = await API.get("/customer/orders");
      setOrders(res.data.data);
      dispatch({ type: "SET_ORDERS", payload: res.data.data });
      localStorage.setItem("customer_orders", JSON.stringify(res.data.data));
    } catch {
      showToast("Failed to load orders", "danger");
    }
  }

  async function cancelOrder(id) {
    try {
      await API.put(`/customer/orders/${id}/cancel`);
      showToast("Order cancelled", "success");
      await loadOrders();
    } catch (error) {
      showToast(error.response?.data?.message || "Cancel failed", "danger");
    }
  }

  async function addRating(e) {
    e.preventDefault();
    try {
      await API.post("/customer/ratings", form);
      showToast("Rating added successfully", "success");
      setShowModal(false);
      setForm({ book_id: "", order_id: "", rating: 5, comment: "" });
      setSelectedOrder(null);
      await loadOrders();
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to add rating",
        "danger",
      );
    }
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2 className="fw-bold text-warning">My Orders</h2>
        <p className="text-light">Track and manage your orders</p>
      </div>

      {!orders.length && (
        <div
          className="card shadow-lg border-0"
          style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
          <div className="card-body text-center py-5">
            <h4>No Orders Yet</h4>
            <p className="text-light">Start shopping books</p>
            <Link
              to="/customer/books"
              className="btn fw-bold mt-3"
              style={{
                background: "linear-gradient(90deg,#667eea,#764ba2)",
                color: "#fff",
              }}>
              Browse Books
            </Link>
          </div>
        </div>
      )}

      <div className="row g-4">
        {orders.map((order, index) => {
          const orderDate = new Date(order.created_at);
          const now = new Date();
          const diffHours = (now - orderDate) / (1000 * 60 * 60);

          return (
            <div key={order.id} className="col-12">
              <div
                className="card shadow-lg border-0 rounded-4"
                style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-3">
                      <small className="text-light">Order Number</small>
                      <h6>{index + 1}</h6>
                    </div>
                    <div className="col-md-3">
                      <small className="text-light">Total</small>
                      <h6 className="text-success">${order.total}</h6>
                    </div>
                    <div className="col-md-3">
                      <small className="text-light">Status</small>
                      <span
                        style={{
                          border: "1px solid gold",
                          borderRadius: "12px",
                          padding: "2px 10px",
                          fontSize: "0.85rem",
                        }}>
                        {order.status}
                      </span>
                    </div>
                    <div className="col-md-3 text-end">
                      <Link
                        to={`/customer/orders/${order.id}`}
                        className="btn fw-bold me-2"
                        style={{
                          background: "linear-gradient(90deg,#11998e,#38ef7d)",
                          color: "#fff",
                        }}>
                        Details
                      </Link>
                      {["pending", "paid"].includes(order.status) &&
                        diffHours <= 24 && (
                          <button
                            onClick={() => cancelOrder(order.id)}
                            className="btn fw-bold"
                            style={{
                              background:
                                "linear-gradient(90deg,#ff6a00,#ee0979)",
                              color: "#fff",
                            }}>
                            Cancel
                          </button>
                        )}
                      {order.status === "delivered" && !order.has_rating && (
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            setForm({ ...form, order_id: order.id });
                            setShowModal(true);
                          }}
                          className="btn fw-bold ms-2"
                          style={{
                            background:
                              "linear-gradient(90deg,#b8860b,#ffd700)",
                            color: "#fff",
                          }}>
                          Add Rating
                        </button>
                      )}
                      {order.has_rating && (
                        <span className="badge bg-success ms-2">Rated</span>
                      )}
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    {order.items?.slice(0, 3).map((item) => (
                      <div key={item.id} className="col-md-4">
                        <span className="fw-bold">{item.book?.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && selectedOrder && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content rounded-4">
              <form onSubmit={addRating}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    Add Rating for Order {selectedOrder.id}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  />
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Book</label>
                    <select
                      name="book_id"
                      className="form-select"
                      value={form.book_id}
                      onChange={(e) =>
                        setForm({ ...form, book_id: e.target.value })
                      }
                      required>
                      <option value="">-- Select Book --</option>
                      {selectedOrder.items.map((item) => (
                        <option key={item.book.id} value={item.book.id}>
                          {item.book.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Rating</label>
                    <select
                      name="rating"
                      className="form-select"
                      value={form.rating}
                      onChange={(e) =>
                        setForm({ ...form, rating: e.target.value })
                      }>
                      {[1, 2, 3, 4, 5].map((val) => (
                        <option key={val} value={val}>
                          {val} Star{val > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Comment</label>
                    <textarea
                      rows="3"
                      name="comment"
                      className="form-control"
                      value={form.comment}
                      onChange={(e) =>
                        setForm({ ...form, comment: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn fw-bold"
                    style={{
                      background: "linear-gradient(90deg,#667eea,#764ba2)",
                      color: "#fff",
                    }}
                    onClick={() => setShowModal(false)}>
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn fw-bold"
                    style={{
                      background: "linear-gradient(90deg,#28a745,#218838)",
                      color: "#fff",
                    }}>
                    Submit Rating
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
