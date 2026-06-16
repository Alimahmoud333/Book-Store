import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../../api/axios";
import { useToast } from "../../../context/ToastContext";
import { IMAGE_URL } from "../../../constant";


export default function OrderDetailsPage() {
  const { id } = useParams();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [orderNumber, setOrderNumber] = useState(null);

  useEffect(() => {
    const localOrders = localStorage.getItem("customer_orders");
    if (localOrders) {
      const parsed = JSON.parse(localOrders);
      const foundIndex = parsed.findIndex((o) => o.id == id);
      if (foundIndex !== -1) {
        setOrder(parsed[foundIndex]);
        setOrderNumber(foundIndex + 1);
        setLoading(false);
      }
    }
    loadOrder();
  }, [id]);

  async function loadOrder() {
    try {
      const res = await API.get(`/customer/orders/${id}`);
      setOrder(res.data);
      let localOrders = localStorage.getItem("customer_orders");
      localOrders = localOrders ? JSON.parse(localOrders) : [];
      const updatedOrders = localOrders.map((o) =>
        o.id === res.data.id ? res.data : o,
      );
      localStorage.setItem("customer_orders", JSON.stringify(updatedOrders));
      const foundIndex = updatedOrders.findIndex((o) => o.id == id);
      if (foundIndex !== -1) {
        setOrderNumber(foundIndex + 1);
      }
    } catch {
      showToast("Failed to load order", "danger");
    } finally {
      setLoading(false);
    }
  }

  function getBadge(status) {
    switch (status) {
      case "pending":
        return "warning";
      case "paid":
        return "info";
      case "shipped":
        return "primary";
      case "delivered":
        return "success";
      case "cancelled":
        return "danger";
      default:
        return "secondary";
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Order not found</div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div
        className="card shadow-lg border-0 rounded-4 mb-4"
        style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h3 className="fw-bold text-warning">Order {orderNumber}</h3>
            <p className="text-light mb-0">Total: ${order.total}</p>
          </div>
          <span
            className={`badge fs-6 bg-${getBadge(order.status)}`}
            style={{ border: "2px solid gold" }}>
            {order.status}
          </span>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div
            className="card shadow-lg border-0 rounded-4"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body">
              <h4 className="fw-bold mb-4 text-warning">Ordered Books</h4>
              {order.items?.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center border-bottom py-3">
                  <img
                    src={
                      item.book?.image
                        ? `${IMAGE_URL}${item.book.image}`
                        : "https://placehold.co/100x140"
                    }
                    width="90"
                    height="120"
                    className="rounded shadow-sm"
                    alt={item.book?.title}
                    style={{ border: "3px solid gold" }}
                  />
                  <div className="ms-3 flex-grow-1">
                    <h5 className="fw-bold mb-1">{item.book?.title}</h5>
                    <p className="text-light mb-1">{item.book?.author?.name}</p>
                    <p className="small">Qty: {item.quantity}</p>
                  </div>
                  <div className="fw-bold text-success">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div
            className="card shadow-lg border-0 rounded-4 mb-4"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body">
              <h5 className="fw-bold text-warning">Shipping Address</h5>
              <hr />
              <p className="mb-1">
                <strong>{order.address?.full_name}</strong>
              </p>
              <p className="mb-1">{order.address?.phone}</p>
              <p className="mb-1">
                {order.address?.country}, {order.address?.city}
              </p>
              <p className="mb-1">{order.address?.street_address}</p>
              <p className="mb-0">{order.address?.postal_code}</p>
            </div>
          </div>

          <div
            className="card shadow-lg border-0 rounded-4"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body">
              <h5 className="fw-bold text-warning">Payment</h5>
              <hr />
              <p className="mb-1">
                Method: <strong>{order.payment?.payment_method}</strong>
              </p>
              <p className="mb-1">
                Status:{" "}
                <span
                  className={`badge bg-${getBadge(order.payment?.status)}`}
                  style={{ border: "2px solid gold" }}>
                  {order.payment?.status}
                </span>
              </p>
              <h4 className="text-success fw-bold mt-3">${order.total}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
