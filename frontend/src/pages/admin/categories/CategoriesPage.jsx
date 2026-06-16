import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";

import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";

import { useToast } from "../../../context/ToastContext";
import { IMAGE_URL } from "../../../constant";


export default function CategoriesPage() {
  const admin = useAdmin();
  const dispatch = useAdminDispatch();

  const { showToast } = useToast();

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    image: null,
  });

  const [preview, setPreview] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(null);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // =====================
  // GET CATEGORIES
  // =====================
async function getCategories() {
  try {
    if (!admin.categories.length) {
      dispatch({
        type: "SET_LOADING",
        payload: true,
      });
    }

    const res = await API.get("/admin/categories");

    dispatch({
      type: "SET_CATEGORIES",
      payload: res.data.data,
    });
  } catch (error) {
    dispatch({
      type: "SET_ERROR",
      payload: error.response?.data?.message || "Failed to load categories",
    });

    showToast("Failed to load categories", "danger");
  } finally {
    dispatch({
      type: "SET_LOADING",
      payload: false,
    });
  }
}

useEffect(() => {
  if (admin.categories.length) {
    return;
  }

  getCategories();
}, []);

  // =====================
  // CREATE
  // =====================

  async function handleCreate(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      return showToast("Category name is required", "warning");
    }

    try {
      const data = new FormData();

      data.append("name", form.name);

      if (form.image) {
        data.append("image", form.image);
      }

      const res = await API.post("/admin/categories", data);

      dispatch({
        type: "ADD_CATEGORY",
        payload: res.data.category,
      });

      showToast("Category created successfully", "success");

      setForm({
        name: "",
        image: null,
      });

      setPreview("");

      setShowCreateModal(false);
    } catch (error) {
      showToast(error.response?.data?.message || "Create failed", "danger");
    }
  }

  // =====================
  // UPDATE
  // =====================

  async function handleUpdate() {
    try {
      const data = new FormData();

      data.append("name", selectedCategory.name);

      if (selectedCategory.imageFile) {
        data.append("image", selectedCategory.imageFile);
      }

      const res = await API.post(
        `/admin/categories/${selectedCategory.id}`,
        data,
      );

      dispatch({
        type: "UPDATE_CATEGORY",
        payload: res.data.category,
      });

      showToast("Category updated successfully", "success");

      setShowEditModal(false);
    } catch (error) {
      showToast("Update failed", "danger");
    }
  }

  // =====================
  // DELETE
  // =====================

  async function handleDelete() {
    try {
      await API.delete(`/admin/categories/${selectedCategory.id}`);

      dispatch({
        type: "DELETE_CATEGORY",
        payload: selectedCategory.id,
      });

      showToast("Category deleted successfully", "success");

      setShowDeleteModal(false);
    } catch (error) {
      showToast("Delete failed", "danger");
    }
  }

  // =====================
  // SEARCH
  // =====================

  const filteredCategories = useMemo(() => {
    return admin.categories.filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, admin.categories]);

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Categories</h2>

          <p className="text-muted">Manage bookstore categories</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}>
          + Add Category
        </button>
      </div>

      {/* SEARCH */}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <input
            className="form-control"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* LOADING */}

      {admin.loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
        </div>
      )}

      {/* EMPTY */}

      {!admin.loading && filteredCategories.length === 0 && (
        <div className="card shadow-sm border-0">
          <div className="card-body text-center py-5">
            <h5>No Categories Found</h5>
          </div>
        </div>
      )}

      {/* TABLE */}

      {!admin.loading && filteredCategories.length > 0 && (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th width="200">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.id}</td>

                    <td>
                      <img
                        src={
                          category.image
                            ? `${IMAGE_URL}${category.image}`
                            : "https://placehold.co/80x80"
                        }
                        width="60"
                        height="60"
                        className="rounded object-fit-cover"
                      />
                    </td>

                    <td>
                      <span className="fw-semibold">{category.name}</span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => {
                            setSelectedCategory(category);

                            setShowEditModal(true);
                          }}>
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            setSelectedCategory(category);

                            setShowDeleteModal(true);
                          }}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE MODAL */}

      {showCreateModal && (
        <div
          className="modal d-block"
          style={{
            background: "rgba(0,0,0,.5)",
          }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Add Category</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                />
              </div>

              <form onSubmit={handleCreate}>
                <div className="modal-body">
                  <input
                    className="form-control mb-3"
                    placeholder="Category Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />

                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) => {
                      const file = e.target.files[0];

                      setForm({
                        ...form,
                        image: file,
                      });

                      setPreview(URL.createObjectURL(file));
                    }}
                  />

                  {preview && (
                    <img src={preview} className="img-fluid mt-3 rounded" />
                  )}
                </div>

                <div className="modal-footer">
                  <button type="submit" className="btn btn-primary">
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}

      {showEditModal && selectedCategory && (
        <div
          className="modal d-block"
          style={{
            background: "rgba(0,0,0,.5)",
          }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Category</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                />
              </div>

              <div className="modal-body">
                <input
                  className="form-control mb-3"
                  value={selectedCategory.name}
                  onChange={(e) =>
                    setSelectedCategory({
                      ...selectedCategory,
                      name: e.target.value,
                    })
                  }
                />

                <input
                  type="file"
                  className="form-control"
                  onChange={(e) =>
                    setSelectedCategory({
                      ...selectedCategory,
                      imageFile: e.target.files[0],
                    })
                  }
                />
              </div>

              <div className="modal-footer">
                <button className="btn btn-warning" onClick={handleUpdate}>
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}

      {showDeleteModal && selectedCategory && (
        <div
          className="modal d-block"
          style={{
            background: "rgba(0,0,0,.5)",
          }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Delete Category</h5>
              </div>

              <div className="modal-body">
                Are you sure you want to delete{" "}
                <strong>{selectedCategory.name}</strong>?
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