import { useState } from "react";

export default function RatingModal({
  show,
  onClose,
  onSubmit,
  orderId,
  bookId,
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      order_id: orderId,
      book_id: bookId,
      rating,
      comment,
    });
  };

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5>Add Rating</h5>

            <button className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <select
                className="form-select mb-3"
                value={rating}
                onChange={(e) => setRating(e.target.value)}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>

              <textarea
                className="form-control"
                placeholder="Comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}></textarea>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}>
                Close
              </button>

              <button className="btn btn-dark">Submit Rating</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
