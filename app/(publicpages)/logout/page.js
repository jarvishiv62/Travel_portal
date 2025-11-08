"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "../public.module.css";

export default function LogoutPage() {
  const [status, setStatus] = useState("logging-out"); // logging-out, success, error
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Simulate logout process
    const logoutTimer = setTimeout(() => {
      // Simulate API call to logout
      handleLogout();
    }, 1500);

    return () => clearTimeout(logoutTimer);
  }, []);

  useEffect(() => {
    if (status === "success" && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else if (status === "success" && countdown === 0) {
      // Redirect to home or login page
      // router.push('/');
    }
  }, [status, countdown]);

  const handleLogout = async () => {
    try {
      // Simulate logout API call
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        // Clear any stored tokens or user data
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      } else {
        throw new Error("Logout failed");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleRetryLogout = () => {
    setStatus("logging-out");
    setTimeout(() => handleLogout(), 1000);
  };

  return (
    <div className={styles["logout-container"]}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-8 col-md-6 col-lg-4">
            <div
              className={`card ${styles["logout-card"]} text-center rounded-4`}
            >
              <div className="card-body p-5">
                {status === "logging-out" && (
                  <>
                    <div className="mb-4">
                      <div
                        className="spinner-border text-primary mb-3"
                        style={{ width: "3rem", height: "3rem" }}
                        role="status"
                      >
                        <span className="visually-hidden">Logging out...</span>
                      </div>
                      <i
                        className={`bi bi-box-arrow-right ${styles["logout-icon"]}`}
                      ></i>
                    </div>
                    <h2 className="h4 fw-bold mb-3">Logging you out...</h2>
                    <p className="text-muted mb-0">
                      Please wait while we securely log you out of your account.
                    </p>
                  </>
                )}

                {status === "success" && (
                  <>
                    <div className="mb-4">
                      <i className="bi bi-check-circle-fill text-success display-1 mb-3"></i>
                    </div>
                    <h2 className="h4 fw-bold mb-3 text-success">
                      Successfully Logged Out
                    </h2>
                    <p className="text-muted mb-4">
                      Thank you for using our travel platform. Your session has
                      been securely ended.
                    </p>
                    <div className="alert alert-info border-0 rounded-3 mb-4">
                      <small>
                        <i className="bi bi-info-circle me-2"></i>
                        Redirecting to home page in {countdown} seconds...
                      </small>
                    </div>
                    <div className="d-grid gap-2">
                      <Link href="/" className="btn btn-primary rounded-3">
                        <i className="bi bi-house me-2"></i>Go to Home Page
                      </Link>
                      <Link
                        href="/login"
                        className="btn btn-outline-secondary rounded-3"
                      >
                        <i className="bi bi-box-arrow-in-right me-2"></i>Sign In
                        Again
                      </Link>
                    </div>
                  </>
                )}

                {status === "error" && (
                  <>
                    <div className="mb-4">
                      <i className="bi bi-exclamation-triangle-fill text-warning display-1 mb-3"></i>
                    </div>
                    <h2 className="h4 fw-bold mb-3 text-warning">
                      Logout Error
                    </h2>
                    <p className="text-muted mb-4">
                      There was an issue logging you out. Please try again or
                      close your browser.
                    </p>
                    <div className="d-grid gap-2">
                      <button
                        onClick={handleRetryLogout}
                        className="btn btn-primary rounded-3"
                      >
                        <i className="bi bi-arrow-clockwise me-2"></i>Try Again
                      </button>
                      <Link
                        href="/"
                        className="btn btn-outline-secondary rounded-3"
                      >
                        <i className="bi bi-house me-2"></i>Go to Home Page
                      </Link>
                    </div>
                  </>
                )}

                {/* Security Notice */}
                <div className="mt-4 pt-4 border-top">
                  <small className="text-muted">
                    <i className="bi bi-shield-check me-1"></i>
                    For your security, we recommend clearing your browser cache
                    and cookies.
                  </small>
                </div>
              </div>
            </div>

            {/* Additional Security Tips */}
            <div className="text-center mt-4">
              <div className="card bg-white bg-opacity-25 border-0 rounded-3">
                <div className="card-body p-3">
                  <h6 className="text-white fw-semibold mb-2">
                    <i className="bi bi-lightbulb me-2"></i>Security Tips
                  </h6>
                  <ul className="list-unstyled mb-0 text-white-75 small text-start">
                    <li className="mb-1">
                      • Always log out from shared computers
                    </li>
                    <li className="mb-1">
                      • Clear browser data after using public WiFi
                    </li>
                    <li className="mb-0">
                      • Keep your password secure and private
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
