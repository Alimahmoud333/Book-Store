import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../../api/axios";
import { useToast } from "../../../context/ToastContext";
import { useCustomerDispatch } from "../../../context/CustomerContext";

export default function FinancePaymentsPage() {
  const [payments, setPayments] = useState(() => {
    const stored = localStorage.getItem("finance_payments");
    return stored ? JSON.parse(stored) : [];
  });
  const [loading, setLoading] = useState(payments.length === 0);
  const { showToast } = useToast();
  const dispatch = useCustomerDispatch();

  useEffect(() => {
    loadPayments();
  }, []);

  async function loadPayments(page = 1) {
    try {
      const res = await API.get(`/finance/payments?page=${page}`);
      setPayments(res.data.data);
      localStorage.setItem("finance_payments", JSON.stringify(res.data.data));
    } catch (error) {
      showToast("Failed to load finance payments", "danger");
    } finally {
      setLoading(false);
    }
  }

  async function markPaid(id) {
    try {
      const res = await API.post(`/finance/payments/${id}/mark-paid`);
      const updatedPayment = res.data.payment;

      setPayments((prev) =>
        prev.map((p) => (p.id === id ? updatedPayment : p)),
      );

      localStorage.setItem(
        "finance_payments",
        JSON.stringify(payments.map((p) => (p.id === id ? updatedPayment : p))),
      );

      dispatch({ type: "MARK_PAYMENT_PAID", payload: updatedPayment });

      showToast("Payment marked as paid successfully", "success");
    } catch (error) {
      showToast("Failed to mark payment as paid", "danger");
    }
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
      <h2 className="fw-bold mb-4 text-dark">Finance Payments</h2>
      <div className="table-responsive">
        <table className="table table-hover align-middle shadow-sm rounded-3">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Order</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr key={payment.id}>
                <td>{index + 1}</td>
                <td>{payment.user?.name}</td>
                <td>#{payment.order?.id}</td>
                <td className="fw-bold">${payment.amount}</td>
                <td>
                  <span
                    className={`badge ${
                      payment.status === "paid"
                        ? "bg-success"
                        : payment.status === "failed"
                          ? "bg-danger"
                          : "bg-warning"
                    }`}>
                    {payment.status}
                  </span>
                </td>
                <td className="d-flex gap-2">
                  <Link
                    to={`/finance/payments/${payment.id}`}
                    className="btn btn-sm btn-outline-primary">
                    View Details
                  </Link>
                  {payment.status !== "paid" && (
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => markPaid(payment.id)}>
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No payments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
