import { useEffect, useState, useMemo } from "react";
import API from "../../../api/axios";
import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";
import { useToast } from "../../../context/ToastContext";

export default function RatingsPage() {
  const { ratings } = useAdmin();
  const dispatch = useAdminDispatch();
  const { showToast } = useToast();

  const [searchBook, setSearchBook] = useState("");
  const [searchStars, setSearchStars] = useState("");

  useEffect(() => {
    fetchRatings();
  }, []);

  const fetchRatings = async () => {
    try {
      const { data } = await API.get("/admin/ratings");
      dispatch({ type: "SET_RATINGS", payload: data.data });
    } catch (error) {
      showToast("Failed to load ratings", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this rating?")) return;
    try {
      await API.delete(`/admin/ratings/${id}`);
      dispatch({ type: "DELETE_RATING", payload: id });
      showToast("Rating deleted successfully", "success");
    } catch (error) {
      showToast("Failed to delete rating", "error");
    }
  };

  const filteredRatings = useMemo(() => {
    return ratings.filter((rating) => {
      const matchesBook = rating.book?.title
        ?.toLowerCase()
        .includes(searchBook.toLowerCase());

      const matchesStars = searchStars
        ? rating.rating === Number(searchStars)
        : true;

      return matchesBook && matchesStars;
    });
  }, [ratings, searchBook, searchStars]);

  const renderStars = (count) => {
    return "⭐".repeat(count);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Ratings Management</h2>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body row g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search by book name..."
              value={searchBook}
              onChange={(e) => setSearchBook(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={searchStars}
              onChange={(e) => setSearchStars(e.target.value)}>
              <option value="">All Ratings</option>
              <option value="1">⭐</option>
              <option value="2">⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="5">⭐⭐⭐⭐⭐</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Book</th>
              <th>Order</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRatings.length > 0 ? (
              filteredRatings.map((rating, index) => (
                <tr key={rating.id}>
                  <td>{index + 1}</td>
                  <td>{rating.user?.name}</td>
                  <td>{rating.book?.title}</td>
                  <td>{rating.order?.id}</td>
                  <td>{renderStars(rating.rating)}</td>
                  <td>{rating.comment}</td>
                  <td>{new Date(rating.created_at).toLocaleString()}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(rating.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No ratings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
