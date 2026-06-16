import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../../api/axios";
import { useToast } from "../../../context/ToastContext";

export default function FinancePaymentDetailsPage() {
  const { id } = useParams();
  const [payment, setPayment] = useState(() => {
    const stored = localStorage.getItem("finance_payments");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.find((p) => String(p.id) === String(id)) || null;
    }
    return null;
  });
  const [loading, setLoading] = useState(payment ? false : true);
  const { showToast } = useToast();

  useEffect(() => {
    async function loadPayment() {
      try {
        const res = await API.get(`/finance/payments/${id}`);
        setPayment(res.data);

        const stored = localStorage.getItem("finance_payments");
        let updated = [];
        if (stored) {
          updated = JSON.parse(stored).map((p) =>
            p.id === res.data.id ? res.data : p,
          );
        } else {
          updated = [res.data];
        }
        localStorage.setItem("finance_payments", JSON.stringify(updated));
      } catch (error) {
        showToast("Failed to load payment details", "danger");
      } finally {
        setLoading(false);
      }
    }
    loadPayment();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!payment) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger">Payment not found</div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Payment Details</h2>
            <Link to="/finance/payments" className="btn btn-secondary btn-sm">
              Back to Payments
            </Link>
          </div>
          <p>
            <strong>User:</strong> {payment.user?.name}
          </p>
          <p>
            <strong>Order:</strong> {payment.order?.id}
          </p>
          <p>
            <strong>Amount:</strong> ${payment.amount}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`badge ${
                payment.status === "paid"
                  ? "bg-success"
                  : payment.status === "failed"
                    ? "bg-danger"
                    : "bg-warning"
              } ms-2`}>
              {payment.status}
            </span>
          </p>
          <p>
            <strong>Address:</strong>{" "}
            {payment.order?.address
              ? `${payment.order.address.city}, ${payment.order.address.street}`
              : "-"}
          </p>

          <h4 className="mt-4">Order Items</h4>
          <ul className="list-group">
            {payment.order?.items?.map((item, index) => (
              <li key={item.id} className="list-group-item">
                {index + 1}. {item.book?.title} × {item.quantity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
