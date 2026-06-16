import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SuccessPage() {
  const navigate = useNavigate();

  useEffect(() => {
  
    const timer = setTimeout(() => {
      navigate("/customer/cart"); 
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container py-5 text-center">
      <div className="card shadow-lg border-0 rounded-4 p-5">
        <h2 className="text-success fw-bold mb-3"> Payment Successful</h2>
        <p className="text-muted">
          Thank you for your purchase! You will be redirected to the home page
          shortly...
        </p>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/customer/categories")}>
          Go to Home Now
        </button>
      </div>
    </div>
  );
}
