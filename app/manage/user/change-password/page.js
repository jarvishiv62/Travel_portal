"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "../user.module.css";

export default function ChangePasswordPage() {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }

    // Calculate password strength for new password
    if (field === "newPassword") {
      calculatePasswordStrength(value);
    }
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;

    if (password.length >= 8) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/\d/.test(password)) strength += 1;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 1;

    setPasswordStrength(strength);
  };

  const getPasswordStrengthConfig = () => {
    const configs = {
      0: { class: "", text: "" },
      1: { class: "bg-danger", text: "Very Weak" },
      2: { class: "bg-warning", text: "Weak" },
      3: { class: "bg-info", text: "Fair" },
      4: { class: "bg-primary", text: "Good" },
      5: { class: "bg-success", text: "Strong" },
    };
    return configs[passwordStrength] || configs[0];
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters long";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (formData.currentPassword === formData.newPassword) {
      newErrors.newPassword =
        "New password must be different from current password";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert("Password changed successfully!");
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setPasswordStrength(0);
    }, 1500);
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const strengthConfig = getPasswordStrengthConfig();

  return (
    <div className={styles.container}>
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <nav
            className={`${styles.breadcrumb} breadcrumb`}
            aria-label="breadcrumb"
          >
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/manage" className={styles.breadcrumbLink}>
                  Dashboard
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link
                  href="/manage/user/profile"
                  className={styles.breadcrumbLink}
                >
                  Profile
                </Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Change Password
              </li>
            </ol>
          </nav>

          <div className={`${styles.card} ${styles.fadeIn}`}>
            <div className={styles.cardBody}>
              <div className="text-center mb-4">
                <div
                  className="bg-gradient text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: "80px",
                    height: "80px",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <i className="fas fa-key fa-2x"></i>
                </div>
                <h3 className="fw-bold mb-2">Change Password</h3>
                <p className="text-muted">
                  Keep your account secure with a strong password
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Current Password */}
                <div className="mb-3">
                  <label className="form-label fw-medium">
                    Current Password
                  </label>
                  <div className="position-relative">
                    <input
                      type={showPasswords.current ? "text" : "password"}
                      className={`form-control ${styles.formControl} ${
                        errors.currentPassword ? "is-invalid" : ""
                      }`}
                      value={formData.currentPassword}
                      onChange={(e) =>
                        handleInputChange("currentPassword", e.target.value)
                      }
                      placeholder="Enter your current password"
                    />
                    <button
                      type="button"
                      className="btn btn-link position-absolute end-0 top-50 translate-middle-y pe-3 text-muted"
                      onClick={() => togglePasswordVisibility("current")}
                    >
                      <i
                        className={`fas ${
                          showPasswords.current ? "fa-eye-slash" : "fa-eye"
                        }`}
                      ></i>
                    </button>
                    {errors.currentPassword && (
                      <div className="invalid-feedback">
                        {errors.currentPassword}
                      </div>
                    )}
                  </div>
                </div>

                {/* New Password */}
                <div className="mb-3">
                  <label className="form-label fw-medium">New Password</label>
                  <div className="position-relative">
                    <input
                      type={showPasswords.new ? "text" : "password"}
                      className={`form-control ${styles.formControl} ${
                        errors.newPassword ? "is-invalid" : ""
                      }`}
                      value={formData.newPassword}
                      onChange={(e) =>
                        handleInputChange("newPassword", e.target.value)
                      }
                      placeholder="Enter your new password"
                    />
                    <button
                      type="button"
                      className="btn btn-link position-absolute end-0 top-50 translate-middle-y pe-3 text-muted"
                      onClick={() => togglePasswordVisibility("new")}
                    >
                      <i
                        className={`fas ${
                          showPasswords.new ? "fa-eye-slash" : "fa-eye"
                        }`}
                      ></i>
                    </button>
                    {errors.newPassword && (
                      <div className="invalid-feedback">
                        {errors.newPassword}
                      </div>
                    )}
                  </div>

                  {/* Password Strength Indicator */}
                  {formData.newPassword && (
                    <div className="mt-2">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <small className="text-muted fw-medium">
                          Password Strength:
                        </small>
                        <small
                          className={`fw-medium ${
                            strengthConfig.class.includes("danger")
                              ? "text-danger"
                              : strengthConfig.class.includes("warning")
                              ? "text-warning"
                              : strengthConfig.class.includes("info")
                              ? "text-info"
                              : strengthConfig.class.includes("primary")
                              ? "text-primary"
                              : strengthConfig.class.includes("success")
                              ? "text-success"
                              : ""
                          }`}
                        >
                          {strengthConfig.text}
                        </small>
                      </div>
                      <div
                        className={`${styles.passwordStrength} progress`}
                        style={{ height: "4px" }}
                      >
                        <div
                          className={`progress-bar ${strengthConfig.class}`}
                          style={{ width: `${(passwordStrength / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                  <label className="form-label fw-medium">
                    Confirm New Password
                  </label>
                  <div className="position-relative">
                    <input
                      type={showPasswords.confirm ? "text" : "password"}
                      className={`form-control ${styles.formControl} ${
                        errors.confirmPassword ? "is-invalid" : ""
                      }`}
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        handleInputChange("confirmPassword", e.target.value)
                      }
                      placeholder="Re-enter your new password"
                    />
                    <button
                      type="button"
                      className="btn btn-link position-absolute end-0 top-50 translate-middle-y pe-3 text-muted"
                      onClick={() => togglePasswordVisibility("confirm")}
                    >
                      <i
                        className={`fas ${
                          showPasswords.confirm ? "fa-eye-slash" : "fa-eye"
                        }`}
                      ></i>
                    </button>
                    {errors.confirmPassword && (
                      <div className="invalid-feedback">
                        {errors.confirmPassword}
                      </div>
                    )}
                  </div>
                </div>

                {/* Password Requirements */}
                <div className={`alert ${styles.alertInfo} mb-4`}>
                  <h6 className="alert-heading fw-semibold">
                    <i className="fas fa-info-circle me-2"></i>
                    Password Requirements:
                  </h6>
                  <ul className="mb-0 small">
                    <li className="mb-1">At least 8 characters long</li>
                    <li className="mb-1">
                      Include both uppercase and lowercase letters
                    </li>
                    <li className="mb-1">Include at least one number</li>
                    <li>Include at least one special character (!@#$%^&*)</li>
                  </ul>
                </div>

                {/* Buttons */}
                <div className="d-flex gap-3">
                  <button
                    type="submit"
                    className={`btn ${styles.primaryButton} flex-fill justify-content-center`}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Updating...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save me-2"></i>
                        Update Password
                      </>
                    )}
                  </button>
                  <Link
                    href="/manage/user/profile"
                    className={`btn ${styles.secondaryButton}`}
                  >
                    Cancel
                  </Link>
                </div>
              </form>

              {/* Security Tips */}
              <div className="mt-4 pt-4 border-top">
                <h6 className="fw-semibold mb-3">Security Tips:</h6>
                <div className="row g-2">
                  <div className="col-12">
                    <div className={styles.trustBadge}>
                      <i className="fas fa-shield-alt text-success"></i>
                      <small>
                        Use a unique password that you don't use elsewhere
                      </small>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className={styles.trustBadge}>
                      <i className="fas fa-clock text-info"></i>
                      <small>
                        Change your password regularly (every 3-6 months)
                      </small>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className={styles.trustBadge}>
                      <i className="fas fa-eye-slash text-warning"></i>
                      <small>Never share your password with anyone</small>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className={styles.trustBadge}>
                      <i className="fas fa-mobile-alt text-primary"></i>
                      <small>Consider enabling two-factor authentication</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Security Options */}
          <div className={`${styles.card} mt-4 ${styles.fadeIn}`}>
            <div className={styles.cardBody}>
              <h5 className="mb-3 fw-semibold">Additional Security</h5>
              <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                <div>
                  <h6 className="mb-1 fw-medium">Two-Factor Authentication</h6>
                  <small className="text-muted">
                    Add an extra layer of security to your account
                  </small>
                </div>
                <button className={`btn ${styles.primaryButton} btn-sm`}>
                  Enable 2FA
                </button>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                <div>
                  <h6 className="mb-1 fw-medium">Login Sessions</h6>
                  <small className="text-muted">
                    View and manage your active sessions
                  </small>
                </div>
                <button className={`btn ${styles.secondaryButton} btn-sm`}>
                  Manage Sessions
                </button>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-1 fw-medium">Login Alerts</h6>
                  <small className="text-muted">
                    Get notified of suspicious login attempts
                  </small>
                </div>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="loginAlerts"
                    defaultChecked
                  />
                  <label
                    className="form-check-label"
                    htmlFor="loginAlerts"
                  ></label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
