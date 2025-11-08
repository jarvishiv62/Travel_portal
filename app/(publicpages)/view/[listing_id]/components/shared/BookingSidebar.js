// components/shared/BookingSidebar.js
"use client";
import { useState } from "react";
import styles from "../../page.module.css";

export default function BookingSidebar({ listing, bookingData }) {
  const [formData, setFormData] = useState({
    checkinDate: "",
    checkoutDate: "",
    adults: 1,
    children: 0,
  });

  const calculateTotal = () => {
    if (bookingData?.totalPrice) {
      return bookingData.totalPrice;
    }
    const basePrice = bookingData?.basePrice || 2000;
    const nights = 2;
    const taxes = Math.floor(basePrice * nights * 0.18);
    return basePrice * nights + taxes;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    // Handle booking submission
    console.log('Booking submitted:', { ...formData, ...bookingForm });
    setShowBookingModal(false);
    // Reset form
    setBookingForm({
      name: '',
      email: '',
      phone: '',
      specialRequests: ''
    });
  };

  const handleBookingInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <div className={styles.bookingSidebar}>
        <div className={styles.priceContainer}>
          <div className="d-flex align-items-baseline justify-content-center mb-2 flex-wrap">
            {bookingData?.originalPrice && (
              <span className={styles.originalPrice}>
                ₹{bookingData.originalPrice.toLocaleString()}
              </span>
            )}
            <span className={styles.price}>
              ₹{(bookingData?.basePrice || 2000).toLocaleString()}
            </span>
            <span className={styles.pricePeriod}>
              {listing.category === "hotels"
                ? "/night"
                : listing.category === "cab"
                ? "/trip"
                : "/person"}
            </span>
          </div>
          {bookingData?.originalPrice && (
            <div className={styles.discountBadge}>
              Save ₹
              {(
                bookingData.originalPrice - bookingData.basePrice || 0
              ).toLocaleString()}
              !
            </div>
          )}
        </div>

        <form>
          <div className="mb-3">
            <label className="form-label fw-medium">Check-in Date</label>
            <input
              type="date"
              className="form-control form-control-lg"
              value={formData.checkinDate}
              onChange={(e) => handleInputChange("checkinDate", e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium">Check-out Date</label>
            <input
              type="date"
              className="form-control form-control-lg"
              value={formData.checkoutDate}
              onChange={(e) =>
                handleInputChange("checkoutDate", e.target.value)
              }
            />
          </div>
          <div className="row g-2 mb-4">
            <div className="col-6">
              <label className="form-label fw-medium">Adults</label>
              <select
                className="form-select form-select-lg"
                value={formData.adults}
                onChange={(e) => handleInputChange("adults", e.target.value)}
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4+ Adults</option>
              </select>
            </div>
            <div className="col-6">
              <label className="form-label fw-medium">Children</label>
              <select
                className="form-select form-select-lg"
                value={formData.children}
                onChange={(e) => handleInputChange("children", e.target.value)}
              >
                <option value="0">0 Children</option>
                <option value="1">1 Child</option>
                <option value="2">2 Children</option>
                <option value="3">3+ Children</option>
              </select>
            </div>
          </div>

          <div className="border-top pt-3 mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span className="fw-medium">Base Price</span>
              <span className="fw-bold">
                ₹{(bookingData?.basePrice || 2000).toLocaleString()}
              </span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="fw-medium">Taxes & Fees</span>
              <span className="fw-bold">
                ₹
                {Math.floor(
                  (bookingData?.basePrice || 2000) * 0.18
                ).toLocaleString()}
              </span>
            </div>
            <div className="d-flex justify-content-between fw-bold border-top pt-2 fs-5">
              <span>Total</span>
              <span style={{ color: "var(--primary-color)" }}>
                ₹{calculateTotal().toLocaleString()}
              </span>
            </div>
          </div>

          <button
            type="button"
            className={styles.bookingButton}
            onClick={() => setShowBookingModal(true)}
          >
            <i className="fas fa-calendar-check me-2"></i>Book Now
          </button>
          <button
            type="button"
            className={`${styles.bookingButton} ${styles.secondary}`}
          >
            <i className="fas fa-heart me-2"></i>Add to Wishlist
          </button>
        </form>

        {bookingData?.features && (
          <div className={styles.bookingFeatures}>
            <h6 className="mb-3 fw-bold">What's Included:</h6>
            {bookingData.features.map((feature, index) => (
              <div key={index} className={styles.bookingFeature}>
                <i className={`fas fa-check ${styles.bookingFeatureIcon}`}></i>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* Contact Info */}
        <div className="mt-4 pt-4 border-top">
          <h6 className="fw-bold mb-3">Need Help?</h6>
          <div className="d-flex align-items-center mb-3">
            <i
              className="fas fa-phone me-3"
              style={{ color: "var(--primary-color)" }}
            ></i>
            <span className="fw-medium">+91 98765 43210</span>
          </div>
          <div className="d-flex align-items-center mb-3">
            <i
              className="fas fa-envelope me-3"
              style={{ color: "var(--primary-color)" }}
            ></i>
            <span className="fw-medium">support@travelportal.com</span>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className={`modal fade ${showBookingModal ? 'show d-block' : ''}`} style={{ backgroundColor: showBookingModal ? 'rgba(0,0,0,0.5)' : 'transparent' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Complete Your Booking</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowBookingModal(false)}
                  aria-label="Close"
                ></button>
              </div>
              <form onSubmit={handleBookingSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <h6 className="mb-3">Booking Summary</h6>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Base Price:</span>
                      <span>₹{bookingData?.basePrice?.toLocaleString() || '0'}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Taxes & Fees:</span>
                      <span>₹{Math.floor((bookingData?.basePrice || 0) * 0.18).toLocaleString()}</span>
                    </div>
                    <div className="d-flex justify-content-between fw-bold border-top pt-2 mb-3">
                      <span>Total:</span>
                      <span>₹{calculateTotal().toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Full Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="name"
                      value={bookingForm.name}
                      onChange={handleBookingInputChange}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email <span className="text-danger">*</span></label>
                    <input 
                      type="email" 
                      className="form-control" 
                      name="email"
                      value={bookingForm.email}
                      onChange={handleBookingInputChange}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone Number <span className="text-danger">*</span></label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      name="phone"
                      value={bookingForm.phone}
                      onChange={handleBookingInputChange}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Special Requests</label>
                    <textarea 
                      className="form-control" 
                      rows="3"
                      name="specialRequests"
                      value={bookingForm.specialRequests}
                      onChange={handleBookingInputChange}
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowBookingModal(false)}
                  >
                    Close
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-check-circle me-2"></i>Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
