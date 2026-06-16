import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });

  function validate() {
    const newErrors = {};
    const nameRegex = /^[A-Za-z ]+$/;
    const emailRegex = /^[A-Za-z0-9._%+-]+@bookAli\.com$/;
    const phoneRegex = /^(03|70|71|76|78|79|81)\d{6}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    // Explanation: at least 8 chars, must contain letters and numbers

    if (!nameRegex.test(form.name))
      newErrors.name = "Name contains letters only";
    if (!emailRegex.test(form.email))
      newErrors.email = "Email must end with @bookAli.com";
    if (!phoneRegex.test(form.phone)) newErrors.phone = "Phone number invalid";
    if (!passwordRegex.test(form.password))
      newErrors.password =
        "Password must be at least 8 characters and contain both letters and numbers";
    if (form.password !== form.password_confirmation)
      newErrors.password_confirmation = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      await register(form);
      showToast("Account Created Successfully", "success");

      // Redirect to login page instead of dashboard
      navigate("/login");
    } catch (error) {
      showToast(error?.response?.data?.message || "Register Failed", "danger");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Register" subtitle="Create your account">
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label className="fw-bold">Name</label>
          <input
            className={`form-control bg-dark text-light ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-2">
          <label className="fw-bold">Email</label>
          <input
            type="email"
            className={`form-control bg-dark text-light ${errors.email ? "is-invalid" : ""}`}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="mb-2">
          <label className="fw-bold">Phone</label>
          <input
            className={`form-control bg-dark text-light ${errors.phone ? "is-invalid" : ""}`}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone && (
            <div className="invalid-feedback">{errors.phone}</div>
          )}
        </div>

        <div className="mb-2">
          <label className="fw-bold">Password</label>
          <input
            type="password"
            className={`form-control bg-dark text-light ${errors.password ? "is-invalid" : ""}`}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {errors.password && (
            <div className="invalid-feedback">{errors.password}</div>
          )}
        </div>

        <div className="mb-4">
          <label className="fw-bold">Confirm Password</label>
          <input
            type="password"
            className={`form-control bg-dark text-light ${errors.password_confirmation ? "is-invalid" : ""}`}
            value={form.password_confirmation}
            onChange={(e) =>
              setForm({ ...form, password_confirmation: e.target.value })
            }
          />
          {errors.password_confirmation && (
            <div className="invalid-feedback">
              {errors.password_confirmation}
            </div>
          )}
        </div>

        <button
          className="btn w-100 fw-bold"
          disabled={loading}
          style={{
            background: "linear-gradient(90deg, #c0790e 0%, #7d501b 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "12px",
          }}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Creating Account...
            </>
          ) : (
            "Register"
          )}
        </button>

        <div className="text-center mt-4">
          <span className="text-white">Already have account?</span>
          <Link className="ms-2 fw-bold text-white" to="/login">
            Login
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
