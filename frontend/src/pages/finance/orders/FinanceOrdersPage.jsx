import { useEffect, useState } from "react";
import API from "../../../api/axios";
import { useToast } from "../../../context/ToastContext";
import jsPDF from "jspdf";

export default function FinanceOrdersPage() {
  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem("finance_orders");
    return stored ? JSON.parse(stored) : [];
  });
  const [loading, setLoading] = useState(orders.length === 0);
  const { showToast } = useToast();

  useEffect(() => {
    if (orders.length === 0) {
      loadOrders();
    }
  }, []);

  async function loadOrders(page = 1) {
    try {
      const res = await API.get(`/finance/orders?page=${page}`);
      setOrders(res.data.data);
      localStorage.setItem("finance_orders", JSON.stringify(res.data.data));
    } catch (error) {
      showToast("Failed to load finance orders", "danger");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, status) {
    try {
      const res = await API.put(`/finance/orders/${id}/status`, { status });
      showToast("Order status updated", "success");
      const updated = orders.map((o) =>
        o.id === id ? { ...o, status: res.data.order.status } : o,
      );
      setOrders(updated);
      localStorage.setItem("finance_orders", JSON.stringify(updated));
    } catch (error) {
      console.error(error);
      showToast("Failed to update order status", "danger");
    }
  }

  function printOrder(order) {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Order Details", 20, 20);

    doc.setFontSize(12);
    // doc.text(`Order ID: ${order.id}`, 20, 40);
    doc.text(`User: ${order.user?.name || "-"}`, 20, 50);
    doc.text(`Status: ${order.status}`, 20, 60);
    doc.text(`Total: $${order.total}`, 20, 70);
    doc.text(`Payment: ${order.payment?.payment_method || "-"}`, 20, 80);
    doc.text(
      `Address: ${
        order.address ? `${order.address.city}, ${order.address.street_address}` : "-"
      }`,
      20,
      90,
    );
    doc.text(
      `Created At: ${new Date(order.created_at).toLocaleString()}`,
      20,
      100,
    );

    doc.text("Items:", 20, 120);
    order.items?.forEach((item, i) => {
      doc.text(
        `${i + 1}. ${item.book?.title} × ${item.quantity}`,
        30,
        130 + i * 10,
      );
    });

    doc.save(`${order.user?.name || "order"}_order.pdf`);

  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Finance Orders</h2>

      <div className="table-responsive">
        <table className="table table-hover align-middle shadow-sm rounded-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Status</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Address</th>
              <th>Items</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td>{order.user?.name}</td>
                <td>
                  <span
                    className={`badge ${
                      order.status === "delivered"
                        ? "bg-success"
                        : order.status === "paid"
                          ? "bg-primary"
                          : order.status === "cancelled"
                            ? "bg-danger"
                            : "bg-warning"
                    }`}>
                    {order.status}
                  </span>
                </td>
                <td className="fw-bold">${order.total}</td>
                <td>{order.payment?.payment_method}</td>
                <td>
                  {order.address
                    ? `${order.address.city}, ${order.address.street}`
                    : "-"}
                </td>
                <td>
                  <ul className="list-unstyled mb-0">
                    {order.items?.map((item, i) => (
                      <li key={item.id}>
                        {i + 1}. {item.book?.title} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>{new Date(order.created_at).toLocaleString()}</td>
                <td>
                  <div className="btn-group">
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          className="btn btn-success btn-sm rounded-pill px-3 d-flex align-items-center"
                          onClick={() => updateStatus(order.id, "delivered")}>
                           Delivered
                        </button>
                        <button
                          className="btn btn-primary btn-sm rounded-pill px-3 d-flex align-items-center"
                          onClick={() => updateStatus(order.id, "paid")}>
                           Paid
                        </button>
                        <button
                          className="btn btn-danger btn-sm rounded-pill px-3 d-flex align-items-center"
                          onClick={() => updateStatus(order.id, "cancelled")}>
                           Cancel
                        </button>
                        <button
                          className="btn btn-outline-secondary btn-sm rounded-pill px-3 d-flex align-items-center"
                          onClick={() => printOrder(order)}>
                           Print PDF
                        </button>
                      </div>
                    </td>
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center text-muted">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
