"use client";

import styles from "../public.module.css";

export default function AuthLayout({
  children,
  title,
  subtitle,
  icon = "bi-person-circle",
}) {
  return (
    <div className={`${styles["auth-bg"]} d-flex align-items-center py-5`}>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-12 col-xl-12">
            <div className={`card ${styles["auth-card"]} border-0 rounded-4`}>
              <div className="card-body p-4 p-md-5">
                {/* Brand / Header */}
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <i
                      className={`${icon} ${styles["text-gradient"]} display-4`}
                    ></i>
                  </div>
                  <h1 className="h3 fw-bold mb-2">{title}</h1>
                  <p className="text-muted">{subtitle}</p>
                </div>

                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
