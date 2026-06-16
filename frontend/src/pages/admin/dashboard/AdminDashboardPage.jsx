import { useEffect } from "react";
import API from "../../../api/axios";
import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";
import { useToast } from "../../../context/ToastContext";

export default function AdminDashboardPage() {
  const admin = useAdmin();
  const dispatch = useAdminDispatch();
  const { showToast } = useToast();

  async function getDashboard() {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const res = await API.get("/admin/dashboard");
      dispatch({ type: "SET_DASHBOARD", payload: res.data });
    } catch (error) {
      showToast("Failed to load dashboard", "danger");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    getDashboard();
  }, []);

  return (
    <div className="container-fluid py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold text-dark">Admin Dashboard</h2>
          <p className="text-muted">Overview of system statistics</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#e0f7fa,#80deea)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Users</h5>
              <h2 className="fw-bold text-dark">
                {admin.dashboard?.total_users ?? 0}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#e8f5e9,#a5d6a7)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Books</h5>
              <h2 className="fw-bold text-dark">
                {admin.dashboard?.total_books ?? 0}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#fff3e0,#ffcc80)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Orders</h5>
              <h2 className="fw-bold text-dark">
                {admin.dashboard?.total_orders ?? 0}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: "linear-gradient(135deg,#ffebee,#ef9a9a)" }}>
            <div className="card-body text-center">
              <h5 className="fw-bold text-dark">Sales</h5>
              <h2 className="fw-bold text-dark">
                ${admin.dashboard?.total_sales ?? 0}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
