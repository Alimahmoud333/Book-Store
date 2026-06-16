import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ email: "", password: "" });

  function validate() {
    let newErrors = {};
    const emailRegex = /^[A-Za-z0-9._%+-]+@bookAli\.com$/;

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Email must end with @bookAli.com";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await login(form);
      showToast("Welcome Back", "success");

      if (res.user.role === "customer") navigate("/customer/categories");
      if (res.user.role === "admin") navigate("/admin/dashboard");
      if (res.user.role === "finance") navigate("/finance/dashboard");
    } catch (error) {
      showToast(
        error?.response?.data?.message || "Invalid email or password",
        "danger",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Login" subtitle="Access your account">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-bold">Email</label>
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

        <div className="mb-4">
          <label className="form-label fw-bold">Password</label>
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

        <button
          disabled={loading}
          className="btn w-100 fw-bold"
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
              Logging In...
            </>
          ) : (
            "Login"
          )}
        </button>

        <div className="text-center mt-4">
          <span className="text-white">Don't have account?</span>
          <Link className="ms-2 fw-bold text-white" to="/register">
            Register
          </Link>
        </div>

        <div className="text-center mt-2">
          <Link
            to="/forgot-password"
            className="text-decoration-none fw-bold text-warning">
            Forgot Password?
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
