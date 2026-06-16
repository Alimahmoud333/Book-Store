import { useEffect, useState } from "react";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../../../constant";


export default function CartPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [totalPrice, setTotalPrice] = useState(0);
  const [updateInputs, setUpdateInputs] = useState({});

  useEffect(() => {
    const localCart = localStorage.getItem("cart");
    if (localCart) {
      const items = JSON.parse(localCart);
      dispatch({ type: "SET_CART", payload: items });
      calculateTotal(items);
      const initialInputs = {};
      items.forEach((item) => {
        initialInputs[item.id] = 0;
      });
      setUpdateInputs(initialInputs);
      setLoading(false);
    }
    loadCart();
  }, []);

  async function loadCart() {
    try {
      const res = await API.get("/customer/cart");
      const items = res.data.cart?.items || [];
      dispatch({ type: "SET_CART", payload: items });
      calculateTotal(items);
      localStorage.setItem("cart", JSON.stringify(items));
      const initialInputs = {};
      items.forEach((item) => {
        initialInputs[item.id] = 0;
      });
      setUpdateInputs(initialInputs);
    } catch (error) {
      showToast("Failed to load cart", "danger");
    } finally {
      setLoading(false);
    }
  }

  function calculateTotal(items) {
    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    setTotalPrice(total.toFixed(2));
  }

  async function applyUpdate(id) {
    const changeQty = updateInputs[id] || 0;
    const currentItem = customer.cart.find((i) => i.id === id);
    if (!currentItem) return;
    const newQty = currentItem.quantity + changeQty;
    if (newQty < 1) {
      showToast("Quantity cannot be less than 1", "warning");
      return;
    }
    try {
      await API.put(`/customer/cart/update/${id}`, { quantity: newQty });
      showToast("Quantity updated", "success");
      await loadCart();
    } catch (error) {
      showToast(error.response?.data?.message || "Update failed", "danger");
      await loadCart();
    }
  }

  async function removeItem(id) {
    const updatedCart = customer.cart.filter((item) => item.id !== id);
    dispatch({ type: "SET_CART", payload: updatedCart });
    calculateTotal(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    try {
      await API.delete(`/customer/cart/remove/${id}`);
      showToast("Item removed", "success");
    } catch {
      showToast("Delete failed", "danger");
      await loadCart();
    }
  }

  async function clearCart() {
    dispatch({ type: "CLEAR_CART" });
    setTotalPrice(0);
    localStorage.removeItem("cart");
    try {
      await API.delete("/customer/cart/clear");
      showToast("Cart cleared", "success");
    } catch {
      showToast("Failed to clear cart", "danger");
      await loadCart();
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-warning">Shopping Cart</h2>
        {customer.cart.length > 0 && (
          <button
            className="btn fw-bold"
            style={{
              background: "linear-gradient(90deg,#ff6a00,#ee0979)",
              color: "#fff",
            }}
            onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {customer.cart.length === 0 && (
        <div
          className="card shadow-lg border-0"
          style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
          <div className="card-body text-center py-5">
            <h4>Your cart is empty</h4>
            <Link
              to="/customer/books"
              className="btn mt-3 fw-bold"
              style={{
                background: "linear-gradient(90deg,#667eea,#764ba2)",
                color: "#fff",
              }}>
              Browse Books
            </Link>
          </div>
        </div>
      )}

      {customer.cart.length > 0 && (
        <>
          <div
            className="card shadow-lg border-0"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="table-responsive">
              <table className="table align-middle mb-0 text-white">
                <thead style={{ backgroundColor: "#1c1c1c" }}>
                  <tr>
                    <th>Book</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Update Quantity (+/-)</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {customer.cart.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={
                              item.book?.image
                                ? `${IMAGE_URL}${item.book.image}`
                                : "https://placehold.co/80"
                            }
                            width="70"
                            height="90"
                            className="rounded"
                            alt=""
                            style={{ border: "3px solid gold" }}
                          />
                          <div>
                            <div className="fw-bold">{item.book?.title}</div>
                            <small className="text-light">
                              {item.book?.author?.name}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>${item.price}</td>
                      <td>{item.quantity}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <input
                            type="number"
                            min={-item.quantity + 1}
                            max={item.book?.stock}
                            value={updateInputs[item.id] || 0}
                            className="form-control text-center"
                            onChange={(e) =>
                              setUpdateInputs({
                                ...updateInputs,
                                [item.id]: Number(e.target.value),
                              })
                            }
                          />
                          <button
                            className="btn btn-sm fw-bold"
                            style={{
                              background:
                                "linear-gradient(90deg,#11998e,#38ef7d)",
                              color: "#fff",
                            }}
                            onClick={() => applyUpdate(item.id)}>
                            Apply
                          </button>
                        </div>
                      </td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button
                          className="btn btn-sm fw-bold"
                          style={{
                            background:
                              "linear-gradient(90deg,#ff6a00,#ee0979)",
                            color: "#fff",
                          }}
                          onClick={() => removeItem(item.id)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            className="card shadow-lg border-0 mt-4"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body d-flex justify-content-between align-items-center">
              <h4>Total</h4>
              <h4 className="text-success">${totalPrice}</h4>
            </div>
            <div className="card-footer text-end">
              <Link
                to="orders/checkout"
                className="btn fw-bold"
                style={{
                  background: "linear-gradient(90deg,#667eea,#764ba2)",
                  color: "#fff",
                }}>
                Proceed To Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
