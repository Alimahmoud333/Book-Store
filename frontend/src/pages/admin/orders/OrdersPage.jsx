import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";
import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";
import { useToast } from "../../../context/ToastContext";

export default function OrdersPage() {
  const admin = useAdmin();
  const dispatch = useAdminDispatch();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  async function getOrders() {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const res = await API.get("/admin/orders");
      dispatch({
        type: "SET_ORDERS",
        payload: res.data.data,
      });
    } catch (error) {
      showToast("Failed to load orders", "danger");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    getOrders();
  }, []);

  async function handleUpdateStatus() {
    try {
      const res = await API.post(`/admin/orders/${selectedOrder.id}/status`, {
        status: selectedOrder.status,
      });
      dispatch({
        type: "UPDATE_ORDER_STATUS",
        payload: res.data.order,
      });
      showToast("Order status updated successfully", "success");
      setShowStatusModal(false);
    } catch {
      showToast("Update failed", "danger");
    }
  }

  async function handleDelete() {
    try {
      await API.delete(`/admin/orders/${selectedOrder.id}`);
      dispatch({
        type: "DELETE_ORDER",
        payload: selectedOrder.id,
      });
      showToast("Order deleted successfully", "success");
      setShowDeleteModal(false);
    } catch {
      showToast("Delete failed", "danger");
    }
  }

  const filteredOrders = useMemo(() => {
    return admin.orders.filter((order) =>
      order.user?.name?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, admin.orders]);

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Orders</h2>
          <p className="text-muted">Manage customer orders</p>
        </div>
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search by customer name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="row g-4">
        {filteredOrders.map((order, index) => (
          <div key={order.id} className="col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="fw-bold">Order {index + 1}</h5>
                <p className="text-muted">
                  Customer: {order.user?.name} ({order.user?.email})
                </p>
                <p>
                  Items:{" "}
                  {order.items?.map((item) => (
                    <span key={item.id} className="badge bg-secondary me-1">
                      {item.book?.title} x {item.quantity} (${item.subtotal})
                    </span>
                  ))}
                </p>
                <p>
                  Address:{" "}
                  {order.address
                    ? `${order.address.street_address}, ${order.address.city}`
                    : "No address"}
                </p>
                <p>Total: ${order.total}</p>
                <span className="badge bg-info">{order.status}</span>

                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => {
                      setSelectedOrder(order);
                      setShowStatusModal(true);
                    }}>
                    Update Status
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      setSelectedOrder(order);
                      setShowDeleteModal(true);
                    }}>
                    Delete
                  </button>
                  <button
                    className="btn btn-sm btn-info"
                    onClick={() =>
                      (window.location.href = `/admin/orders/${order.id}/map`)
                    }>
                    Show Location on Map
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showStatusModal && selectedOrder && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Update Order Status</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowStatusModal(false)}
                />
              </div>
              <div className="modal-body">
                <select
                  className="form-select"
                  value={selectedOrder.status}
                  onChange={(e) =>
                    setSelectedOrder({
                      ...selectedOrder,
                      status: e.target.value,
                    })
                  }>
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowStatusModal(false)}>
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleUpdateStatus}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && selectedOrder && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Delete Order</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                />
              </div>
              <div className="modal-body">
                Are you sure you want to delete Order #{selectedOrder.id}?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
