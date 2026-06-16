import { useEffect, useState } from "react";
import API from "../../../api/axios";
import {
  useFinance,
  useFinanceDispatch,
} from "../../../context/FinanceContext";
import { useToast } from "../../../context/ToastContext";

export default function FinanceDashboardPage() {
  const finance = useFinance();
  const dispatch = useFinanceDispatch();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(
    Object.keys(finance.dashboard).length === 0,
  );

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const res = await API.get("/finance/dashboard");
      dispatch({ type: "SET_DASHBOARD", payload: res.data });
    } catch (error) {
      showToast("Failed to load finance dashboard", "danger");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  const d = finance.dashboard;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-5 text-white">Finance Dashboard</h2>

      {/* TOTALS */}
      <div className="row g-4">
        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#e3f2fd,#90caf9)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-white">Orders</h5>
              <h2 className="fw-bold text-dark">{d.total_orders}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#e8f5e9,#a5d6a7)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Payments</h5>
              <h2 className="fw-bold text-dark">{d.total_payments}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#fff3e0,#ffcc80)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Customers</h5>
              <h2 className="fw-bold text-dark">{d.total_customers}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#ffebee,#ef9a9a)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Total Sales</h5>
              <h2 className="fw-bold text-dark">${d.total_sales}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* PAYMENT STATUS */}
      <h4 className="fw-bold mt-5 mb-3 text-white">Payment Status</h4>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body text-center">
              <h6 className="fw-bold text-dark">Pending</h6>
              <h4 className="text-warning">{d.pending_payments}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body text-center">
              <h6 className="fw-bold text-dark">Paid</h6>
              <h4 className="text-success">{d.paid_payments}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body text-center">
              <h6 className="fw-bold text-dark">Failed</h6>
              <h4 className="text-danger">{d.failed_payments}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT PAYMENTS */}
      <h4 className="fw-bold mt-5 mb-3 text-white">Recent Payments</h4>
      <div className="card border-0 shadow-lg rounded-4">
        <div className="card-body">
          {d.recent_payments?.length === 0 && (
            <div className="text-muted">No recent payments</div>
          )}
          {d.recent_payments?.map((payment, index) => (
            <div
              key={payment.id}
              className="d-flex justify-content-between align-items-center border-bottom py-2">
              <div>
                <strong>#{index + 1}</strong> - {payment.user?.name}
              </div>
              <div>
                <span className="badge bg-info me-2">{payment.status}</span>
                <span className="fw-bold text-success">${payment.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
