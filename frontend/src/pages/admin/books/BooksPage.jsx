import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";

import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";
import { useToast } from "../../../context/ToastContext";
import { IMAGE_URL } from "../../../constant";


export default function BooksPage() {
  const admin = useAdmin();
  const dispatch = useAdminDispatch();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    author_id: "",
    category_id: "",
    image: null,
  });

  // =================================
  // GET BOOKS
  // =================================
  async function getBooks() {
    try {
      dispatch({ type: "SET_LOADING", payload: true });

      const res = await API.get("/admin/books");

      dispatch({
        type: "SET_BOOKS",
        payload: res.data.data,
      });
    } catch (error) {
      showToast("Failed to load books", "danger");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    getBooks();
  }, []);

  // =================================
  // CREATE BOOK
  // =================================
  async function handleCreate(e) {
    e.preventDefault();

    if (!form.title.trim()) {
      return showToast("Book title is required", "warning");
    }

    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("stock", form.stock);
      data.append("author_id", form.author_id);
      data.append("category_id", form.category_id);

      if (form.image) {
        data.append("image", form.image);
      }

      const res = await API.post("/admin/books", data);

      dispatch({
        type: "ADD_BOOK",
        payload: res.data.book,
      });

      showToast("Book created successfully", "success");

      setForm({
        title: "",
        description: "",
        price: "",
        stock: "",
        author_id: "",
        category_id: "",
        image: null,
      });
      setPreview("");
      setShowCreateModal(false);
    } catch (error) {
      showToast(error.response?.data?.message || "Create failed", "danger");
    }
  }

  // =================================
  // UPDATE BOOK
  // =================================
  async function handleUpdate() {
    try {
      const data = new FormData();
      data.append("title", selectedBook.title || "");
      data.append("description", selectedBook.description || "");
      data.append("price", selectedBook.price || "");
      data.append("stock", selectedBook.stock || "");
      data.append("author_id", selectedBook.author_id || "");
      data.append("category_id", selectedBook.category_id || "");

      if (selectedBook.imageFile) {
        data.append("image", selectedBook.imageFile);
      }

      const res = await API.post(`/admin/books/${selectedBook.id}`, data);

      dispatch({
        type: "UPDATE_BOOK",
        payload: res.data.book,
      });

      showToast("Book updated successfully", "success");
      setShowEditModal(false);
    } catch {
      showToast("Update failed", "danger");
    }
  }

  // =================================
  // DELETE BOOK
  // =================================
  async function handleDelete() {
    try {
      await API.delete(`/admin/books/${selectedBook.id}`);

      dispatch({
        type: "DELETE_BOOK",
        payload: selectedBook.id,
      });

      showToast("Book deleted successfully", "success");
      setShowDeleteModal(false);
    } catch {
      showToast("Delete failed", "danger");
    }
  }

  // =================================
  // SEARCH
  // =================================
  const filteredBooks = useMemo(() => {
    return admin.books.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, admin.books]);

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Books</h2>
          <p className="text-muted">Manage bookstore books</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}>
          + Add Book
        </button>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* BOOKS LIST */}
      <div className="row g-4">
        {filteredBooks.map((book) => (
          <div key={book.id} className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              {book.image && (
                <img
                  src={IMAGE_URL + book.image}
                  alt={book.title}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h5 className="fw-bold">{book.title}</h5>
                <p className="text-muted">{book.author?.name}</p>
                <p>{book.category?.name}</p>
                <p>
                  ${book.price} | Stock: {book.stock}
                </p>

                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => {
                      setSelectedBook(book);
                      setShowEditModal(true);
                    }}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      setSelectedBook(book);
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
      {/* CREATE MODAL */}
      {showCreateModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Add Book</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                />
              </div>
              <form onSubmit={handleCreate}>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Title"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                  <textarea
                    className="form-control mb-3"
                    placeholder="Description"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Price"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                  />
                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                  />

                  {/* AUTHOR DROPDOWN */}
                  <select
                    className="form-select mb-3"
                    value={form.author_id}
                    onChange={(e) =>
                      setForm({ ...form, author_id: e.target.value })
                    }>
                    <option value="">Select Author</option>
                    {admin.authors.map((author) => (
                      <option key={author.id} value={author.id}>
                        {author.name}
                      </option>
                    ))}
                  </select>

                  {/* CATEGORY DROPDOWN */}
                  <select
                    className="form-select mb-3"
                    value={form.category_id}
                    onChange={(e) =>
                      setForm({ ...form, category_id: e.target.value })
                    }>
                    <option value="">Select Category</option>
                    {admin.categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="file"
                    className="form-control mb-3"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setForm({ ...form, image: file });
                      setPreview(URL.createObjectURL(file));
                    }}
                  />
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="img-fluid rounded"
                    />
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowCreateModal(false)}>
                    Cancel
                  </button>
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
      {showEditModal && selectedBook && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Edit Book</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                />
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={selectedBook.title}
                  onChange={(e) =>
                    setSelectedBook({ ...selectedBook, title: e.target.value })
                  }
                />
                <textarea
                  className="form-control mb-3"
                  value={selectedBook.description}
                  onChange={(e) =>
                    setSelectedBook({
                      ...selectedBook,
                      description: e.target.value,
                    })
                  }
                />
                <input
                  type="number"
                  className="form-control mb-3"
                  value={selectedBook.price}
                  onChange={(e) =>
                    setSelectedBook({ ...selectedBook, price: e.target.value })
                  }
                />
                <input
                  type="number"
                  className="form-control mb-3"
                  value={selectedBook.stock}
                  onChange={(e) =>
                    setSelectedBook({ ...selectedBook, stock: e.target.value })
                  }
                />

                {/* AUTHOR DROPDOWN */}
                <select
                  className="form-select mb-3"
                  value={selectedBook.author_id}
                  onChange={(e) =>
                    setSelectedBook({
                      ...selectedBook,
                      author_id: e.target.value,
                    })
                  }>
                  <option value="">Select Author</option>
                  {admin.authors.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>

                {/* CATEGORY DROPDOWN */}
                <select
                  className="form-select mb-3"
                  value={selectedBook.category_id}
                  onChange={(e) =>
                    setSelectedBook({
                      ...selectedBook,
                      category_id: e.target.value,
                    })
                  }>
                  <option value="">Select Category</option>
                  {admin.categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <input
                  type="file"
                  className="form-control mb-3"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setSelectedBook({ ...selectedBook, imageFile: file });
                    setPreview(URL.createObjectURL(file));
                  }}
                />
                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    className="img-fluid rounded"
                  />
                )}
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

    </div>
  );
}
