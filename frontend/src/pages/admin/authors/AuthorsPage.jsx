import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";

import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";

import { useToast } from "../../../context/ToastContext";
import { IMAGE_URL } from "../../../constant";


export default function AuthorsPage() {
  const admin = useAdmin();

  const dispatch = useAdminDispatch();

  const { showToast } = useToast();

  const [search, setSearch] = useState("");

  const [preview, setPreview] = useState("");

  const [selectedAuthor, setSelectedAuthor] = useState(null);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    birthdate: "",
    deathdate: "",
    age: "",
    bio: "",
    image: null,
  });

  // =================================
  // GET AUTHORS
  // =================================

  async function getAuthors() {
    try {
      dispatch({
        type: "SET_LOADING",
        payload: true,
      });

      const res = await API.get("/admin/authors");

      dispatch({
        type: "SET_AUTHORS",
        payload: res.data.data,
      });
    } catch (error) {
      showToast("Failed to load authors", "danger");
    } finally {
      dispatch({
        type: "SET_LOADING",
        payload: false,
      });
    }
  }

  useEffect(() => {
    getAuthors();
  }, []);

  // =================================
  // CREATE
  // =================================

  async function handleCreate(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      return showToast("Author name is required", "warning");
    }

    try {
      const data = new FormData();

      data.append("name", form.name);

      data.append("birthdate", form.birthdate);

      data.append("deathdate", form.deathdate);

      data.append("age", form.age);

      data.append("bio", form.bio);

      if (form.image) {
        data.append("image", form.image);
      }

      const res = await API.post("/admin/authors", data);

      dispatch({
        type: "ADD_AUTHOR",
        payload: res.data.author,
      });

      showToast("Author created successfully", "success");

      setForm({
        name: "",
        birthdate: "",
        deathdate: "",
        age: "",
        bio: "",
        image: null,
      });

      setPreview("");

      setShowCreateModal(false);
    } catch (error) {
      showToast(error.response?.data?.message || "Create failed", "danger");
    }
  }

  // =================================
  // UPDATE
  // =================================

  async function handleUpdate() {
    try {
      const data = new FormData();

      data.append("name", selectedAuthor.name || "");

      data.append("birthdate", selectedAuthor.birthdate || "");

      data.append("deathdate", selectedAuthor.deathdate || "");

      data.append("age", selectedAuthor.age || "");

      data.append("bio", selectedAuthor.bio || "");

      if (selectedAuthor.imageFile) {
        data.append("image", selectedAuthor.imageFile);
      }

      const res = await API.post(`/admin/authors/${selectedAuthor.id}`, data);

      dispatch({
        type: "UPDATE_AUTHOR",
        payload: res.data.author,
      });

      showToast("Author updated successfully", "success");

      setShowEditModal(false);
    } catch {
      showToast("Update failed", "danger");
    }
  }

  // =================================
  // DELETE
  // =================================

  async function handleDelete() {
    try {
      await API.delete(`/admin/authors/${selectedAuthor.id}`);

      dispatch({
        type: "DELETE_AUTHOR",
        payload: selectedAuthor.id,
      });

      showToast("Author deleted successfully", "success");

      setShowDeleteModal(false);
    } catch {
      showToast("Delete failed", "danger");
    }
  }

  // =================================
  // SEARCH
  // =================================

  const filteredAuthors = useMemo(() => {
    return admin.authors.filter((author) =>
      author.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, admin.authors]);

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Authors</h2>

          <p className="text-muted">Manage bookstore authors</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}>
          + Add Author
        </button>
      </div>



      {/* EMPTY */}

      {!admin.loading && filteredAuthors.length === 0 && (
        <div className="card shadow-sm border-0">
          <div className="card-body text-center py-5">
            <h5>No Authors Found</h5>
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
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Add Author</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                />
              </div>

              <form onSubmit={handleCreate}>
                <div className="modal-body">
                  <div className="row">
                    {/* NAME */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Author Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter author name"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        required
                      />
                    </div>

                    {/* AGE */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Age <span className="text-danger">*</span>
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Age"
                        value={form.age}
                        onChange={(e) =>
                          setForm({ ...form, age: e.target.value })
                        }
                        required
                        min="1"
                      />
                    </div>

                    {/* BIRTHDATE */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Birth Date <span className="text-danger">*</span>
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        value={form.birthdate}
                        onChange={(e) =>
                          setForm({ ...form, birthdate: e.target.value })
                        }
                        required
                      />
                    </div>

                    {/* DEATHDATE */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Death Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={form.deathdate}
                        onChange={(e) =>
                          setForm({ ...form, deathdate: e.target.value })
                        }
                      />
                    </div>

                    {/* BIO */}
                    <div className="col-12 mb-3">
                      <label className="form-label">Biography</label>
                      <textarea
                        rows="4"
                        className="form-control"
                        placeholder="Write author biography..."
                        value={form.bio}
                        onChange={(e) =>
                          setForm({ ...form, bio: e.target.value })
                        }
                      />
                    </div>

                    {/* IMAGE */}
                    <div className="col-12 mb-3">
                      <label className="form-label">Author Image</label>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          setForm({ ...form, image: file });
                          if (file) {
                            setPreview(URL.createObjectURL(file));
                          }
                        }}
                      />
                    </div>

                    {/* PREVIEW */}
                    <div className="col-12 text-center">
                      <img
                        src={
                          preview ? preview : "/default-avatar.png" 
                        }
                        alt="preview"
                        className="img-thumbnail"
                        style={{
                          width: "180px",
                          height: "180px",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowCreateModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create Author
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH INPUT */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search authors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* AUTHORS LIST */}
      <div className="row g-4">
        {filteredAuthors.map((author) => (
          <div key={author.id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src={author.image ? IMAGE_URL + author.image : "/default.png"}
                alt={author.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="fw-bold">{author.name}</h5>
                <p className="text-muted">{author.bio?.slice(0, 80)}...</p>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => {
                      setSelectedAuthor(author);
                      setShowEditModal(true);
                    }}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      setSelectedAuthor(author);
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
      {showEditModal && selectedAuthor && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Edit Author</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                />
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={selectedAuthor.name}
                  onChange={(e) =>
                    setSelectedAuthor({
                      ...selectedAuthor,
                      name: e.target.value,
                    })
                  }
                />
                <textarea
                  className="form-control mb-3"
                  rows="4"
                  value={selectedAuthor.bio}
                  onChange={(e) =>
                    setSelectedAuthor({
                      ...selectedAuthor,
                      bio: e.target.value,
                    })
                  }
                />
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) =>
                    setSelectedAuthor({
                      ...selectedAuthor,
                      imageFile: e.target.files[0],
                    })
                  }
                />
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
      {showDeleteModal && selectedAuthor && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Delete Author</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                />
              </div>
              <div className="modal-body">
                Are you sure you want to delete <b>{selectedAuthor.name}</b>?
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
