"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../user.module.css";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCartItems([
        {
          id: 1,
          title: "Premium Ocean View Resort",
          category: "Hotel",
          location: "Goa, India",
          price: 4500,
          quantity: 2,
          dates: "Aug 30 - Sep 2, 2024",
          image: "https://picsum.photos/150/100?random=1",
          nights: 3,
        },
        {
          id: 2,
          title: "Airport Transfer Service",
          category: "Transportation",
          location: "Mumbai Airport",
          price: 800,
          quantity: 1,
          dates: "Aug 30, 2024",
          image: "https://picsum.photos/150/100?random=2",
        },
        {
          id: 3,
          title: "City Tour Package",
          category: "Tours",
          location: "Mumbai, India",
          price: 2500,
          quantity: 2,
          dates: "Sep 1, 2024",
          image: "https://picsum.photos/150/100?random=3",
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id);
      return;
    }
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const applyPromoCode = () => {
    const validCodes = {
      SAVE10: 10,
      WELCOME20: 20,
      TRAVEL15: 15,
    };

    if (validCodes[promoCode]) {
      setDiscount(validCodes[promoCode]);
      alert(`Promo code applied! ${validCodes[promoCode]}% discount`);
    } else {
      alert("Invalid promo code");
      setDiscount(0);
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = (subtotal * discount) / 100;
  const tax = Math.floor((subtotal - discountAmount) * 0.18);
  const total = subtotal - discountAmount + tax;

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={`${styles.loadingSpinner} ${styles.fadeIn}`}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <nav className={`${styles.breadcrumb} breadcrumb`} aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/manage" className={styles.breadcrumbLink}>
              Dashboard
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Shopping Cart</li>
        </ol>
      </nav>

      <h2 className={`${styles.sectionTitle} mb-4`}>
        <i className="fas fa-shopping-cart me-2"></i>
        Shopping Cart ({cartItems.length} items)
      </h2>

      {cartItems.length === 0 ? (
        <div className={`${styles.card} ${styles.fadeIn}`}>
          <div className={styles.emptyState}>
            <i className="fas fa-shopping-cart"></i>
            <h3>Your cart is empty</h3>
            <p>Add some items to get started!</p>
            <Link href="/" className={styles.primaryButton}>
              <i className="fas fa-shopping-bag me-2"></i>
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className={`row g-4 ${styles.fadeIn}`}>
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className={`${styles.card} ${styles.cardBody}`}>
              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`${index > 0 ? "border-top pt-4" : ""} mb-4`}
                >
                  <div className="row g-3 align-items-center">
                    <div className="col-md-3 col-lg-2">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={150}
                        height={100}
                        className="img-fluid rounded"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className="col-md-5 col-lg-5">
                      <h6 className="mb-2 fw-semibold">{item.title}</h6>
                      <p className="text-muted mb-1">
                        <span className={`badge bg-light text-dark me-2 ${styles.category}`}>
                          {item.category}
                        </span>
                        <i className="fas fa-map-marker-alt me-1"></i>
                        {item.location}
                      </p>
                      <p className="small text-muted mb-1">
                        <i className="fas fa-calendar me-1"></i>
                        {item.dates}
                      </p>
                      {item.nights && (
                        <p className="small text-muted mb-0">
                          <i className="fas fa-moon me-1"></i>
                          {item.nights} nights
                        </p>
                      )}
                    </div>
                    <div className="col-md-2">
                      <div className="input-group input-group-sm">
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <i className="fas fa-minus"></i>
                        </button>
                        <input
                          type="number"
                          className="form-control text-center"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.id,
                              parseInt(e.target.value) || 0
                            )
                          }
                          min="1"
                        />
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <i className="fas fa-plus"></i>
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 text-end">
                      <div className="h6 text-success mb-1 fw-bold">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </div>
                      <small className="text-muted">
                        ₹{item.price.toLocaleString()} each
                      </small>
                    </div>
                    <div className="col-md-1 text-end">
                      <button
                        className={`btn btn-sm ${styles.dangerButton}`}
                        onClick={() => removeItem(item.id)}
                        title="Remove item"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <div className="d-flex justify-content-between align-items-center mt-4 pt-4 border-top">
                <Link href="/" className={`btn ${styles.secondaryButton}`}>
                  <i className="fas fa-arrow-left me-2"></i>
                  Continue Shopping
                </Link>
                <button
                  className={`btn ${styles.dangerButton}`}
                  onClick={() => setCartItems([])}
                >
                  <i className="fas fa-trash me-2"></i>
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div
              className={`${styles.card} ${styles.cardBody} position-sticky`}
              style={{ top: "100px" }}
            >
              <h5 className="mb-3 fw-semibold">Order Summary</h5>

              {/* Promo Code */}
              <div className="mb-3">
                <label className="form-label fw-medium">Promo Code</label>
                <div className="input-group">
                  <input
                    type="text"
                    className={`form-control ${styles.formControl}`}
                    placeholder="Enter code"
                    value={promoCode}
                    onChange={(e) =>
                      setPromoCode(e.target.value.toUpperCase())
                    }
                  />
                  <button
                    className={`btn ${styles.primaryButton}`}
                    onClick={applyPromoCode}
                    style={{ borderRadius: '0 8px 8px 0' }}
                  >
                    Apply
                  </button>
                </div>
                {discount > 0 && (
                  <small className="text-success d-flex align-items-center mt-2">
                    <i className="fas fa-check me-1"></i>
                    {discount}% discount applied
                  </small>
                )}
              </div>

              <div className="border-top pt-3">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span className="fw-medium">₹{subtotal.toLocaleString()}</span>
                </div>

                {discount > 0 && (
                  <div className="d-flex justify-content-between mb-2 text-success">
                    <span>Discount ({discount}%):</span>
                    <span>-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="d-flex justify-content-between mb-2">
                  <span>Tax (18% GST):</span>
                  <span className="fw-medium">₹{tax.toLocaleString()}</span>
                </div>

                <div className="d-flex justify-content-between border-top pt-2 mb-3">
                  <span className="fw-bold">Total:</span>
                  <span className="fw-bold h5 text-success">
                    ₹{total.toLocaleString()}
                  </span>
                </div>

                <Link
                  href="/manage/user/checkout"
                  className={`btn ${styles.primaryButton} w-100 mb-2 justify-content-center`}
                >
                  <i className="fas fa-credit-card me-2"></i>
                  Proceed to Checkout
                </Link>

                <div className="text-center">
                  <small className="text-muted">
                    <i className="fas fa-shield-alt me-1"></i>
                    Secure Checkout
                  </small>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-4 pt-3 border-top">
                <h6 className="mb-3 fw-semibold">Why book with us?</h6>
                <div className={styles.trustBadge}>
                  <i className="fas fa-check-circle text-success"></i>
                  <small>Best Price Guarantee</small>
                </div>
                <div className={styles.trustBadge}>
                  <i className="fas fa-headset text-primary"></i>
                  <small>24/7 Customer Support</small>
                </div>
                <div className={styles.trustBadge}>
                  <i className="fas fa-bolt text-warning"></i>
                  <small>Instant Confirmation</small>
                </div>
                <div className={styles.trustBadge}>
                  <i className="fas fa-shield-alt text-success"></i>
                  <small>Secure Payment</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}