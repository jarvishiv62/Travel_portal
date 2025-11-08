"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../user.module.css";

export default function CheckoutPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState({});

  const [billingInfo, setBillingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);

  const [paymentMethod, setPaymentMethod] = useState("");

  const savedAddresses = [
    {
      id: 1,
      name: "Home",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "9876543210",
      address: "123 Main Street",
      city: "Mumbai",
      state: "MH",
      pincode: "400001",
      fullAddress: "123 Main Street, Mumbai, Maharashtra 400001"
    },
    {
      id: 2,
      name: "Office",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@company.com",
      phone: "9876500000",
      address: "456 Business Park",
      city: "Mumbai",
      state: "MH",
      pincode: "400053",
      fullAddress: "456 Business Park, Andheri, Mumbai 400053"
    },
  ];

  useEffect(() => {
    const cartSummary = {
      items: 3,
      subtotal: 14300,
      discount: 1430,
      tax: 2317,
      total: 15187,
    };

    setOrderData(cartSummary);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
    
    requiredFields.forEach(field => {
      if (!billingInfo[field]) {
        newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
      }
    });

    // Email validation
    if (billingInfo.email && !/\S+@\S+\.\S+/.test(billingInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation (10 digits)
    if (billingInfo.phone && !/^\d{10}$/.test(billingInfo.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Pincode validation (6 digits)
    if (billingInfo.pincode && !/^\d{6}$/.test(billingInfo.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBillingChange = (field, value) => {
    setBillingInfo((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleAddressSelect = (address) => {
    setSelectedAddressId(address.id);
    setBillingInfo({
      firstName: address.firstName,
      lastName: address.lastName,
      email: address.email,
      phone: address.phone,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });
    // Clear any existing errors when selecting an address
    setErrors({});
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    const isValid = validateForm();
    
    if (isValid) {
      setCurrentStep(2);
    } else {
      // Scroll to the first error
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField) {
        document.getElementById(firstErrorField)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const processPayment = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/manage/user/checkout-status?status=success");
    }, 2000);
  };

  const steps = [
    { id: 1, title: "Address", icon: "fas fa-map-marker-alt" },
    { id: 2, title: "Payment", icon: "fas fa-credit-card" },
    { id: 3, title: "Review", icon: "fas fa-check-circle" },
  ];

  return (
    <div className={styles.container}>
      <nav
        className={`${styles.breadcrumb} breadcrumb`}
        aria-label="breadcrumb"
      >
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/manage/user/cart" className={styles.breadcrumbLink}>
              Cart
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Checkout
          </li>
        </ol>
      </nav>

      <h2 className={`${styles.sectionTitle} mb-4`}>
        <i className="fas fa-shield-alt me-2"></i>
        Secure Checkout
      </h2>

      {/* Progress Steps */}
      <div className="mb-5">
        <div className="row">
          {steps.map((step, index) => (
            <div key={step.id} className="col-4">
              <div className="d-flex flex-column align-items-center text-center">
                <div
                  className={`${styles.stepCircle} ${
                    currentStep >= step.id ? "active" : ""
                  } mb-2`}
                >
                  <i className={step.icon}></i>
                </div>
                <p
                  className={`mb-0 fw-medium ${
                    currentStep >= step.id ? "text-primary" : "text-muted"
                  }`}
                >
                  {step.title}
                </p>
                {index < steps.length - 1 && (
                  <div className="position-relative w-100 mt-2">
                    <hr
                      className={`${
                        currentStep > step.id
                          ? "border-primary border-2"
                          : "border-secondary"
                      }`}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`row g-4 ${styles.fadeIn}`}>
        {/* Main Content */}
        <div className="col-lg-8">
          {/* Step 1: Address */}
          {currentStep === 1 && (
            <div className={`${styles.card} ${styles.cardBody}`}>
              <h4 className="mb-4 fw-semibold">
                <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                Billing Address
              </h4>

              {/* Saved Addresses */}
              {savedAddresses.length > 0 && (
                <div className="mb-4">
                  <h6 className="fw-medium mb-3">
                    Select from saved addresses:
                  </h6>
                  <div className="row g-3 mb-4">
                    {savedAddresses.map((address) => (
                      <div key={address.id} className="col-12">
                        <div 
                          className={`card p-3 mb-2 ${selectedAddressId === address.id ? 'border-primary bg-light' : 'border'}`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleAddressSelect(address)}
                        >
                          <div className="form-check mb-0">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="savedAddress"
                              id={`address-${address.id}`}
                              checked={selectedAddressId === address.id}
                              onChange={() => {}}
                            />
                            <label className="form-check-label w-100" htmlFor={`address-${address.id}`}>
                              <div className="d-flex justify-content-between align-items-start">
                                <h6 className="fw-semibold mb-1">{address.name}</h6>
                                {selectedAddressId === address.id && (
                                  <span className="badge bg-primary bg-opacity-10 text-primary">
                                    <i className="fas fa-check-circle me-1"></i>
                                    Selected
                                  </span>
                                )}
                              </div>
                              <p className="mb-1">
                                {address.firstName} {address.lastName}
                              </p>
                              <p className="mb-1 text-muted small">{address.fullAddress}</p>
                              <p className="mb-0 text-muted small">
                                <i className="fas fa-phone-alt me-1"></i>
                                {address.phone}
                              </p>
                              <p className="mb-0 text-muted small">
                                <i className="fas fa-envelope me-1"></i>
                                {address.email}
                              </p>
                            </label>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex align-items-center my-4">
                    <hr className="flex-grow-1" />
                    <span className="px-3 text-muted">OR</span>
                    <hr className="flex-grow-1" />
                  </div>
                </div>
              )}

              {/* New Address Form */}
              <h6 className="fw-medium mb-3">Or enter new address:</h6>
              <form onSubmit={handleAddressSubmit} noValidate>
                <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-medium">First Name *</label>
                  <input
                    id="firstName"
                    type="text"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.firstName ? 'is-invalid' : ''}`}
                    value={billingInfo.firstName}
                    onChange={(e) => handleBillingChange("firstName", e.target.value)}
                    placeholder="Enter first name"
                    required
                  />
                  {isSubmitted && errors.firstName && (
                    <div className="invalid-feedback d-block">
                      {errors.firstName}
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-medium">Last Name *</label>
                  <input
                    id="lastName"
                    type="text"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.lastName ? 'is-invalid' : ''}`}
                    value={billingInfo.lastName}
                    onChange={(e) => handleBillingChange("lastName", e.target.value)}
                    placeholder="Enter last name"
                    required
                  />
                  {isSubmitted && errors.lastName && (
                    <div className="invalid-feedback d-block">
                      {errors.lastName}
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-medium">Email *</label>
                  <input
                    id="email"
                    type="email"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.email ? 'is-invalid' : ''}`}
                    value={billingInfo.email}
                    onChange={(e) => handleBillingChange("email", e.target.value)}
                    placeholder="Enter email address"
                    required
                  />
                  {isSubmitted && errors.email && (
                    <div className="invalid-feedback d-block">
                      {errors.email}
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-medium">Phone *</label>
                  <input
                    id="phone"
                    type="tel"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.phone ? 'is-invalid' : ''}`}
                    value={billingInfo.phone}
                    onChange={(e) => handleBillingChange("phone", e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit phone number"
                    required
                  />
                  {isSubmitted && errors.phone && (
                    <div className="invalid-feedback d-block">
                      {errors.phone}
                    </div>
                  )}
                </div>
                <div className="col-12">
                  <label className="form-label fw-medium">Address *</label>
                  <textarea
                    id="address"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.address ? 'is-invalid' : ''}`}
                    rows="3"
                    value={billingInfo.address}
                    onChange={(e) => handleBillingChange("address", e.target.value)}
                    placeholder="Enter full address"
                    required
                  ></textarea>
                  {isSubmitted && errors.address && (
                    <div className="invalid-feedback d-block">
                      {errors.address}
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-medium">City *</label>
                  <input
                    id="city"
                    type="text"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.city ? 'is-invalid' : ''}`}
                    value={billingInfo.city}
                    onChange={(e) => handleBillingChange("city", e.target.value)}
                    placeholder="Enter city"
                    required
                  />
                  {isSubmitted && errors.city && (
                    <div className="invalid-feedback d-block">
                      {errors.city}
                    </div>
                  )}
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-medium">State *</label>
                  <select
                    id="state"
                    className={`form-select ${styles.select} ${isSubmitted && errors.state ? 'is-invalid' : ''}`}
                    value={billingInfo.state}
                    onChange={(e) => handleBillingChange("state", e.target.value)}
                    required
                  >
                    <option value="">Select State</option>
                    <option value="MH">Maharashtra</option>
                    <option value="DL">Delhi</option>
                    <option value="KA">Karnataka</option>
                    <option value="TN">Tamil Nadu</option>
                  </select>
                  {isSubmitted && errors.state && (
                    <div className="invalid-feedback d-block">
                      {errors.state}
                    </div>
                  )}
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-medium">Pincode *</label>
                  <input
                    id="pincode"
                    type="text"
                    className={`form-control ${styles.formControl} ${isSubmitted && errors.pincode ? 'is-invalid' : ''}`}
                    value={billingInfo.pincode}
                    onChange={(e) => handleBillingChange("pincode", e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit pincode"
                    maxLength="6"
                    required
                  />
                  {isSubmitted && errors.pincode && (
                    <div className="invalid-feedback d-block">
                      {errors.pincode}
                    </div>
                  )}
                </div>
                </div>

                {isSubmitted && Object.keys(errors).length > 0 && (
                  <div className="alert alert-danger mt-3" role="alert">
                    Please fix the errors in the form before proceeding.
                  </div>
                )}

                <div className="d-flex justify-content-end mt-4">
                  <button
                    type="submit"
                    className={`btn ${styles.primaryButton}`}
                  >
                    Continue to Payment
                    <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Payment */}
          {currentStep === 2 && (
            <div className={`${styles.card} ${styles.cardBody}`}>
              <h4 className="mb-4 fw-semibold">
                <i className="fas fa-credit-card me-2 text-primary"></i>
                Payment Method
              </h4>

              <div className="row g-3">
                {/* Online Payment */}
                <div className="col-12">
                  <div 
                    className={`border rounded p-3 ${styles.paymentOption} ${paymentMethod === 'online' ? styles.paymentOptionActive : ''}`}
                    onClick={() => setPaymentMethod('online')}
                  >
                    <div className="d-flex align-items-center">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        id="online"
                        value="online"
                        checked={paymentMethod === 'online'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <label
                        className="form-check-label ms-2 fw-medium w-100"
                        htmlFor="online"
                      >
                        <i className="fas fa-credit-card me-2 text-primary"></i>
                        Online Payment
                      </label>
                    </div>
                    {paymentMethod === "online" && (
                      <div className="mt-3 ps-4">
                        <p className="text-muted small mb-3">
                          You will be redirected to a secure payment gateway to complete your transaction.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pay on Arrival/Check-in */}
                <div className="col-12 mt-3">
                  <div 
                    className={`border rounded p-3 ${styles.paymentOption} ${paymentMethod === 'payOnArrival' ? styles.paymentOptionActive : ''}`}
                    onClick={() => setPaymentMethod('payOnArrival')}
                  >
                    <div className="d-flex align-items-center">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        id="payOnArrival"
                        value="payOnArrival"
                        checked={paymentMethod === 'payOnArrival'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <label
                        className="form-check-label ms-2 fw-medium w-100"
                        htmlFor="payOnArrival"
                      >
                        <i className="fas fa-calendar-check me-2 text-success"></i>
                        Pay on Arrival/Check-in
                      </label>
                    </div>
                    {paymentMethod === "payOnArrival" && (
                      <div className="mt-3 ps-4">
                        <p className="text-muted small mb-0">
                          You can pay at the property during check-in. A valid credit card or cash will be required to secure your booking.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between mt-4">
                <button
                  className={`btn ${styles.secondaryButton}`}
                  onClick={() => setCurrentStep(1)}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Back to Address
                </button>
                <button
                  className={`btn ${styles.primaryButton}`}
                  onClick={() => setCurrentStep(3)}
                  disabled={!paymentMethod}
                >
                  Review Order
                  <i className="fas fa-arrow-right ms-2"></i>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {currentStep === 3 && (
            <div className={`${styles.card} ${styles.cardBody}`}>
              <h4 className="mb-4 fw-semibold">
                <i className="fas fa-check-circle me-2 text-success"></i>
                Review Your Order
              </h4>

              {/* Order Summary */}
              <div className="mb-4">
                <h6 className="fw-semibold mb-3">Billing Address:</h6>
                <div className="bg-light p-3 rounded">
                  <p className="mb-1 fw-medium">John Doe</p>
                  <p className="mb-1 text-muted">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    123 Main Street, Mumbai, Maharashtra 400001
                  </p>
                  <p className="mb-0 text-muted">
                    <i className="fas fa-phone me-2"></i>
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <h6 className="fw-semibold mb-3">Payment Method:</h6>
                <div className="bg-light p-3 rounded">
                  <p className="mb-0 fw-medium">
                    <i
                      className={`fas ${
                        paymentMethod === "card"
                          ? "fa-credit-card text-primary"
                          : paymentMethod === "upi"
                          ? "fa-mobile-alt text-success"
                          : paymentMethod === "netbanking"
                          ? "fa-university text-info"
                          : "fa-wallet text-warning"
                      } me-2`}
                    ></i>
                    {paymentMethod === "card"
                      ? "Credit/Debit Card"
                      : paymentMethod === "upi"
                      ? "UPI Payment"
                      : paymentMethod === "netbanking"
                      ? "Net Banking"
                      : "Digital Wallet"}
                  </p>
                </div>
              </div>

              <div className="form-check mb-4 p-3 bg-light rounded">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="terms"
                  required
                />
                <label className="form-check-label fw-medium" htmlFor="terms">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary">
                    Terms & Conditions
                  </Link>{" "}
                  and
                  <Link href="/privacy" className="text-primary">
                    {" "}
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <div className="d-flex justify-content-between">
                <button
                  className={`btn ${styles.secondaryButton}`}
                  onClick={() => setCurrentStep(2)}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Back to Payment
                </button>
                <button
                  className={`btn btn-success ${styles.primaryButton}`}
                  onClick={processPayment}
                  disabled={loading}
                  style={{ background: "#28a745", borderColor: "#28a745" }}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      ></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-lock me-2"></i>
                      Complete Payment
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="col-lg-4">
          <div
            className={`${styles.card} ${styles.cardBody} position-sticky`}
            style={{ top: "100px" }}
          >
            <h5 className="mb-3 fw-semibold">Order Summary</h5>

            <div className="d-flex justify-content-between mb-2">
              <span>Items ({orderData.items}):</span>
              <span className="fw-medium">
                ₹{orderData.subtotal?.toLocaleString()}
              </span>
            </div>

            <div className="d-flex justify-content-between mb-2 text-success">
              <span>Discount:</span>
              <span>-₹{orderData.discount?.toLocaleString()}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span>Tax & Fees:</span>
              <span className="fw-medium">
                ₹{orderData.tax?.toLocaleString()}
              </span>
            </div>

            <div className="border-top pt-3 mb-4">
              <div className="d-flex justify-content-between">
                <span className="h6 fw-bold">Total:</span>
                <span className="h5 text-success fw-bold">
                  ₹{orderData.total?.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Security Features */}
            <div className="pt-3 border-top">
              <h6 className="fw-semibold mb-3">Security & Trust</h6>
              <div className={styles.trustBadge}>
                <i className="fas fa-shield-alt text-success"></i>
                <small>SSL Encrypted</small>
              </div>
              <div className={styles.trustBadge}>
                <i className="fas fa-lock text-primary"></i>
                <small>Secure Payment Gateway</small>
              </div>
              <div className={styles.trustBadge}>
                <i className="fas fa-undo text-info"></i>
                <small>Money Back Guarantee</small>
              </div>
              <div className={styles.trustBadge}>
                <i className="fas fa-headset text-warning"></i>
                <small>24/7 Customer Support</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
