"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "../auth-layout/AuthLayout";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);

    // Basic client validation
    if (!form.email || !form.password) {
      setMsg({ type: "danger", text: "Please enter email and password." });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Login failed");
      setMsg({
        type: "success",
        text: "Logged in successfully. Redirecting...",
      });

      // TODO: replace with your router push to dashboard or intended URL
      // router.push("/dashboard");
    } catch (err) {
      setMsg({ type: "danger", text: err.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to manage your trips and bookings"
      icon="bi-airplane"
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
        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">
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

        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <label htmlFor="password" className="form-label fw-semibold mb-0">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-decoration-none small text-primary"
            >
              Forgot password?
            </Link>
          </div>
          <div className="input-group">
            <span className="input-group-text border-end-0 bg-light">
              <i className="bi bi-lock text-muted"></i>
            </span>
            <input
              id="password"
              name="password"
              type={showPass ? "text" : "password"}
              className="form-control border-start-0 border-end-0 bg-light"
              placeholder="••••••••"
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

        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="remember"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="remember">
              Remember me for 30 days
            </label>
          </div>
        </div>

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
              Signing in...
            </>
          ) : (
            <>
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Sign in to your account
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="text-center my-4">
        <div className="d-flex align-items-center">
          <hr className="flex-grow-1" />
          <span className="mx-3 text-muted small">or continue with</span>
          <hr className="flex-grow-1" />
        </div>
      </div>

      {/* Social login */}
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

      {/* Sign up link */}
      <div className="text-center pt-3 border-top">
        <p className="mb-0">
          Don't have an account?{" "}
          <Link href="/register" className="text-decoration-none fw-semibold">
            Create one now
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
