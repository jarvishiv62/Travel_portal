"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "../auth-layout/AuthLayout";

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);

    if (
      !form.fullName ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      setMsg({ type: "danger", text: "Please fill in all required fields." });
      return;
    }
    if (form.password.length < 8) {
      setMsg({
        type: "danger",
        text: "Password must be at least 8 characters.",
      });
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMsg({ type: "danger", text: "Passwords do not match." });
      return;
    }
    if (!form.agree) {
      setMsg({
        type: "danger",
        text: "You must agree to the Terms & Privacy Policy.",
      });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Registration failed");

      setMsg({
        type: "success",
        text: "Account created successfully! You can now sign in.",
      });
      // TODO: router.push("/login")
    } catch (err) {
      setMsg({ type: "danger", text: err.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join thousands of travelers and start your journey"
      icon="bi-person-plus"
    >
      {msg && (
        <div
          className={`alert alert-${msg.type} border-0 rounded-3`}
          role="alert"
        >
          <i
            className={`bi ${
              msg.type === "success"
                ? "bi-check-circle"
                : "bi-exclamation-circle"
            } me-2`}
          ></i>
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div className="mb-3">
          <label className="form-label fw-semibold" htmlFor="fullName">
            Full name
          </label>
          <div className="input-group">
            <span className="input-group-text border-end-0 bg-light">
              <i className="bi bi-person text-muted"></i>
            </span>
            <input
              id="fullName"
              name="fullName"
              className="form-control border-start-0 bg-light"
              placeholder="John Doe"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label fw-semibold" htmlFor="email">
            Email address
          </label>
          <div className="input-group">
            <span className="input-group-text border-end-0 bg-light">
              <i className="bi bi-envelope text-muted"></i>
            </span>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control border-start-0 bg-light"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Password Row */}
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold" htmlFor="password">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-light">
                <i className="bi bi-lock text-muted"></i>
              </span>
              <input
                id="password"
                name="password"
                type={showPass ? "text" : "password"}
                className="form-control border-start-0 border-end-0 bg-light"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="btn btn-light border-start-0"
                onClick={() => setShowPass((s) => !s)}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                <i
                  className={`bi ${
                    showPass ? "bi-eye-slash" : "bi-eye"
                  } text-muted`}
                ></i>
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold" htmlFor="confirmPassword">
              Confirm password
            </label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-light">
                <i className="bi bi-shield-check text-muted"></i>
              </span>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                className="form-control border-start-0 border-end-0 bg-light"
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="btn btn-light border-start-0"
                onClick={() => setShowConfirm((s) => !s)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                <i
                  className={`bi ${
                    showConfirm ? "bi-eye-slash" : "bi-eye"
                  } text-muted`}
                ></i>
              </button>
            </div>
          </div>
        </div>

        {/* Agreement checkbox */}
        <div className="mb-4">
          <div className="form-check">
            <input
              id="agree"
              name="agree"
              type="checkbox"
              className="form-check-input"
              checked={form.agree}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="agree">
              I agree to the{" "}
              <a href="/terms" className="text-decoration-none">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="/privacy" className="text-decoration-none">
                Privacy Policy
              </a>
            </label>
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="btn btn-primary w-100 py-3 rounded-3 fw-semibold"
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Creating account...
            </>
          ) : (
            <>
              <i className="bi bi-person-check me-2"></i>
              Create your account
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="text-center my-4">
        <div className="d-flex align-items-center">
          <hr className="flex-grow-1" />
          <span className="mx-3 text-muted small">or sign up with</span>
          <hr className="flex-grow-1" />
        </div>
      </div>

      {/* Social signup */}
      <div className="row g-2 mb-4">
        <div className="col-6">
          <button
            className="btn btn-outline-secondary w-100 rounded-3"
            type="button"
          >
            <i className="bi bi-google me-2"></i>Google
          </button>
        </div>
        <div className="col-6">
          <button
            className="btn btn-outline-secondary w-100 rounded-3"
            type="button"
          >
            <i className="bi bi-facebook me-2"></i>Facebook
          </button>
        </div>
      </div>

      {/* Sign in link */}
      <div className="text-center pt-3 border-top">
        <p className="mb-0">
          Already have an account?{" "}
          <Link href="/login" className="text-decoration-none fw-semibold">
            Sign in instead
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
