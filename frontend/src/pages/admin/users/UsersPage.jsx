import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";

import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";
import { useToast } from "../../../context/ToastContext";

export default function UsersPage() {
  const admin = useAdmin();
  const dispatch = useAdminDispatch();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // =================================
  // GET USERS
  // =================================
  async function getUsers() {
    try {
      dispatch({ type: "SET_LOADING", payload: true });

      const res = await API.get("/admin/users");

      dispatch({
        type: "SET_USERS",
        payload: res.data.data, 
      });
    } catch (error) {
      showToast("Failed to load users", "danger");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  // =================================
  // UPDATE USER
  // =================================
  async function handleUpdate() {
    try {
      const res = await API.put(`/admin/users/${selectedUser.id}`, {
        name: selectedUser.name,
        role: selectedUser.role,
      });

      dispatch({
        type: "UPDATE_USER",
        payload: res.data.user,
      });

      showToast("User updated successfully", "success");
      setShowEditModal(false);
    } catch {
      showToast("Update failed", "danger");
    }
  }

  // =================================
  // DELETE USER
  // =================================
  async function handleDelete() {
    try {
      await API.delete(`/admin/users/${selectedUser.id}`);

      dispatch({
        type: "DELETE_USER",
        payload: selectedUser.id,
      });

      showToast("User deleted successfully", "success");
      setShowDeleteModal(false);
    } catch {
      showToast("Delete failed", "danger");
    }
  }

  // =================================
  // SEARCH
  // =================================
  const filteredUsers = useMemo(() => {
    return admin.users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, admin.users]);

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Users</h2>
          <p className="text-muted">Manage system users</p>
        </div>
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* USERS LIST */}
      <div className="row g-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="fw-bold">{user.name}</h5>
                <p className="text-muted">{user.email}</p>
                <span className="badge bg-primary">{user.role}</span>

                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => {
                      setSelectedUser(user);
                      setShowEditModal(true);
                    }}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      setSelectedUser(user);
                      setShowDeleteModal(true);
                    }}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {showEditModal && selectedUser && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Edit User</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                />
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={selectedUser.name}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, name: e.target.value })
                  }
                />
                <select
                  className="form-select"
                  value={selectedUser.role}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, role: e.target.value })
                  }>
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                  <option value="finance">Finance</option>
                </select>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleUpdate}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {showDeleteModal && selectedUser && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Delete User</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                />
              </div>
              <div className="modal-body">
                Are you sure you want to delete <b>{selectedUser.name}</b>?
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
