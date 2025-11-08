"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../user.module.css";

export default function UserProfilePage() {
  const [user, setUser] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    dateOfBirth: "1990-05-15",
    gender: "male",
    address: "123 Main Street",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    profileImage: "https://picsum.photos/150/150?random=user",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    promotionalEmails: true,
  });
  const fileInputRef = useRef(null);

  const handleInputChange = (field, value) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreferenceChange = (field, value) => {
    setPreferences((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUser((prev) => ({ ...prev, profileImage: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsEditing(false);
      alert("Profile updated successfully!");
    }, 1500);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form or reload data
  };

  return (
    <div className={styles.container}>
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
          <li className="breadcrumb-item active" aria-current="page">
            My Profile
          </li>
        </ol>
      </nav>

      <div className={`row g-4 ${styles.fadeIn}`}>
        {/* Profile Header */}
        <div className="col-12">
          <div className={styles.profileHeader}>
            <div className="row align-items-center">
              <div className="col-md-3 text-center mb-3 mb-md-0">
                <div className={styles.profileImageContainer}>
                  <Image
                    src={user.profileImage}
                    alt="Profile"
                    width={120}
                    height={120}
                    className={styles.profileImage}
                  />
                  {isEditing && (
                    <button
                      className={styles.profileImageEdit}
                      onClick={() => fileInputRef.current?.click()}
                      title="Change Profile Picture"
                    >
                      <i className="fas fa-camera"></i>
                    </button>
                  )}
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    className="d-none"
                  />
                </div>
              </div>
              <div className="col-md-6 text-center text-md-start">
                <h2 className="fw-bold mb-3">
                  {user.firstName} {user.lastName}
                </h2>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                    <i className="fas fa-envelope me-2 opacity-75"></i>
                    <span>{user.email}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                    <i className="fas fa-phone me-2 opacity-75"></i>
                    <span>{user.phone}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                    <i className="fas fa-map-marker-alt me-2 opacity-75"></i>
                    <span>
                      {user.city}, {user.state}
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-md-3 text-center">
                {!isEditing ? (
                  <button
                    className={`btn ${styles.primaryButton}`}
                    onClick={() => setIsEditing(true)}
                  >
                    <i className="fas fa-edit me-2"></i>
                    Edit Profile
                  </button>
                ) : (
                  <div className="d-flex gap-2 justify-content-center">
                    <button
                      className={`btn btn-success ${styles.primaryButton}`}
                      onClick={handleSave}
                      disabled={loading}
                      style={{ background: "#28a745", borderColor: "#28a745" }}
                    >
                      {loading ? (
                        <span className="spinner-border spinner-border-sm me-2"></span>
                      ) : (
                        <i className="fas fa-save me-2"></i>
                      )}
                      Save
                    </button>
                    <button
                      className={`btn ${styles.secondaryButton}`}
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="col-lg-8">
          <div
            className={`${styles.card} ${styles.cardBody} ${
              isEditing ? styles.editModeActive : ""
            }`}
          >
            <div className={styles.sectionHeader}>
              <i className="fas fa-user me-2 text-primary"></i>
              <h5 className="mb-0">Personal Information</h5>
            </div>

            <form>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className={`form-label ${styles.formLabel}`}>
                    First Name
                  </label>
                  <input
                    type="text"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    disabled={!isEditing}
                    placeholder="Enter first name"
                  />
                </div>
                <div className="col-md-6">
                  <label className={`form-label ${styles.formLabel}`}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    disabled={!isEditing}
                    placeholder="Enter last name"
                  />
                </div>
                <div className="col-md-6">
                  <label className={`form-label ${styles.formLabel}`}>
                    Email
                  </label>
                  <input
                    type="email"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter email address"
                  />
                </div>
                <div className="col-md-6">
                  <label className={`form-label ${styles.formLabel}`}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="col-md-6">
                  <label className={`form-label ${styles.formLabel}`}>
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.dateOfBirth}
                    onChange={(e) =>
                      handleInputChange("dateOfBirth", e.target.value)
                    }
                    disabled={!isEditing}
                  />
                </div>
                <div className="col-md-6">
                  <label className={`form-label ${styles.formLabel}`}>
                    Gender
                  </label>
                  <select
                    className={`form-select ${
                      isEditing ? styles.select : styles.formControlDisabled
                    }`}
                    value={user.gender}
                    onChange={(e) =>
                      handleInputChange("gender", e.target.value)
                    }
                    disabled={!isEditing}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className={`form-label ${styles.formLabel}`}>
                    Address
                  </label>
                  <textarea
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    rows="3"
                    value={user.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    disabled={!isEditing}
                    placeholder="Enter full address"
                  ></textarea>
                </div>
                <div className="col-md-4">
                  <label className={`form-label ${styles.formLabel}`}>
                    City
                  </label>
                  <input
                    type="text"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter city"
                  />
                </div>
                <div className="col-md-4">
                  <label className={`form-label ${styles.formLabel}`}>
                    State
                  </label>
                  <select
                    className={`form-select ${
                      isEditing ? styles.select : styles.formControlDisabled
                    }`}
                    value={user.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    disabled={!isEditing}
                  >
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Rajasthan">Rajasthan</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className={`form-label ${styles.formLabel}`}>
                    Pincode
                  </label>
                  <input
                    type="text"
                    className={`form-control ${
                      isEditing
                        ? styles.formControl
                        : styles.formControlDisabled
                    }`}
                    value={user.pincode}
                    onChange={(e) =>
                      handleInputChange("pincode", e.target.value)
                    }
                    disabled={!isEditing}
                    placeholder="Enter pincode"
                    maxLength="6"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar - Only Account Stats */}
        <div className="col-lg-4">
          <div className={`${styles.card} ${styles.cardBody} sticky-top`} style={{top: '20px'}}>
            <div className={styles.sectionHeader}>
              <i className="fas fa-chart-bar me-2 text-primary"></i>
              <h5 className="mb-0">Account Statistics</h5>
            </div>
            <div className="row g-3">
              <div className="col-6">
                <div className={styles.statCard}>
                  <span className={`${styles.statNumber} text-primary`}>12</span>
                  <div className={styles.statLabel}>Total Bookings</div>
                </div>
              </div>
              <div className="col-6">
                <div className={styles.statCard}>
                  <span className={`${styles.statNumber} text-success`}>₹45,250</span>
                  <div className={styles.statLabel}>Total Spent</div>
                </div>
              </div>
              <div className="col-6">
                <div className={styles.statCard}>
                  <span className={`${styles.statNumber} text-info`}>8</span>
                  <div className={styles.statLabel}>Cities Visited</div>
                </div>
              </div>
              <div className="col-6">
                <div className={styles.statCard}>
                  <span className={`${styles.statNumber} text-warning`}>4.8</span>
                  <div className={styles.statLabel}>Avg. Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Sections Below Profile */}
        <div className="col-12 mt-4">
          <div className="row g-4">
            {/* Quick Actions */}
            <div className="col-lg-6">
              <div className={`${styles.card} ${styles.cardBody} h-100`}>
                <div className={styles.sectionHeader}>
                  <i className="fas fa-bolt me-2 text-primary"></i>
                  <h5 className="mb-0">Quick Actions</h5>
                </div>
                <div className="d-grid gap-2">
                  <Link href="/manage/user/change-password" className={`${styles.quickActionCard} text-decoration-none`}>
                    <i className="fas fa-key me-2 text-primary"></i>
                    <span className="fw-medium">Change Password</span>
                  </Link>
                  <Link href="/manage/user/booking-history" className={`${styles.quickActionCard} text-decoration-none`}>
                    <i className="fas fa-history me-2 text-success"></i>
                    <span className="fw-medium">Booking History</span>
                  </Link>
                  <Link href="/manage/user/cart" className={`${styles.quickActionCard} text-decoration-none`}>
                    <i className="fas fa-shopping-cart me-2 text-info"></i>
                    <span className="fw-medium">My Cart</span>
                  </Link>
                  <button className={`${styles.quickActionCard} border-0 bg-transparent text-start text-danger p-3 w-100`}>
                    <i className="fas fa-trash me-2"></i>
                    <span className="fw-medium">Delete Account</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="col-lg-6">
              <div className={`${styles.card} ${styles.cardBody} h-100`}>
                <div className={styles.sectionHeader}>
                  <i className="fas fa-cog me-2 text-primary"></i>
                  <h5 className="mb-0">Notification Preferences</h5>
                </div>

                <div className={styles.preferencesSwitch}>
                  <label className={styles.switchLabel} htmlFor="emailNotifications">
                    <i className="fas fa-envelope me-2 text-primary"></i>
                    Email Notifications
                  </label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="emailNotifications"
                      checked={preferences.emailNotifications}
                      onChange={(e) => handlePreferenceChange("emailNotifications", e.target.checked)}
                    />
                  </div>
                </div>

                <div className={styles.preferencesSwitch}>
                  <label className={styles.switchLabel} htmlFor="smsNotifications">
                    <i className="fas fa-sms me-2 text-success"></i>
                    SMS Notifications
                  </label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="smsNotifications"
                      checked={preferences.smsNotifications}
                      onChange={(e) => handlePreferenceChange("smsNotifications", e.target.checked)}
                    />
                  </div>
                </div>

                <div className={styles.preferencesSwitch}>
                  <label className={styles.switchLabel} htmlFor="promotionalEmails">
                    <i className="fas fa-bullhorn me-2 text-warning"></i>
                    Promotional Emails
                  </label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="promotionalEmails"
                      checked={preferences.promotionalEmails}
                      onChange={(e) => handlePreferenceChange("promotionalEmails", e.target.checked)}
                    />
                  </div>
                </div>

                <div className="mt-3 pt-3 border-top">
                  <small className="text-muted">
                    <i className="fas fa-info-circle me-1"></i>
                    Changes to preferences are saved automatically
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
