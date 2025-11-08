"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "../user.module.css";

export default function CheckoutStatusPage() {
  const [status] = useState("success"); // 👈 change to "failed", "pending", "unknown" for demo
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    // Mock order details for demo
    setOrderDetails({
      orderId: "ORD-2024-987654",
      amount: 15187,
      paymentId: "PAY-45678912",
      date: "03/09/2025",
      items: [
        { name: "Premium Ocean View Resort", quantity: 1, price: 13500 },
        { name: "Airport Transfer", quantity: 1, price: 800 },
      ],
    });
  }, []);

  const getStatusConfig = () => {
    switch (status) {
      case "success":
        return {
          icon: "fas fa-check-circle",
          color: "success",
          bgColor: "#d4edda",
          title: "Payment Successful!",
          message:
            "Your booking has been confirmed and you'll receive a confirmation email shortly.",
        };
      case "failed":
        return {
          icon: "fas fa-times-circle",
          color: "danger",
          bgColor: "#f8d7da",
          title: "Payment Failed!",
          message:
            "There was an issue processing your payment. Please try again or contact support.",
        };
      case "pending":
        return {
          icon: "fas fa-clock",
          color: "warning",
          bgColor: "#fff3cd",
          title: "Payment Pending",
          message:
            "Your payment is being processed. We'll notify you once it's confirmed.",
        };
      default:
        return {
          icon: "fas fa-question-circle",
          color: "secondary",
          bgColor: "#e9ecef",
          title: "Unknown Status",
          message:
            "Unable to determine payment status. Please contact our support team.",
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center pt-5"
      style={{
        background: `linear-gradient(135deg, ${statusConfig.bgColor}20 0%, ${statusConfig.bgColor}40 100%)`,
      }}
    >
      <div className={`${styles.container} text-center ${styles.fadeIn}`}>
        <div
          className={`${styles.card} ${styles.cardBody} mx-auto`}
          style={{ maxWidth: "600px" }}
        >
          {/* Status Icon */}
          <div className={`text-${statusConfig.color} mb-4`}>
            <i
              className={`${statusConfig.icon}`}
              style={{ fontSize: "5rem" }}
            ></i>
          </div>

          {/* Status Title */}
          <h2 className={`fw-bold text-${statusConfig.color} mb-3`}>
            {statusConfig.title}
          </h2>
          <p className="text-muted lead mb-4">{statusConfig.message}</p>

          {/* Order Info (only for success) */}
          {status === "success" && orderDetails && (
            <div className="mb-4">
              <div className={`${styles.card} bg-secondary bg-opacity-10 border-0 p-4 mb-4`}>
                <h5 className="fw-semibold mb-3">Order Details</h5>
                <div className="row g-3 text-start">
                  <div className="col-sm-6">
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Order ID:</span>
                      <span className="fw-medium">{orderDetails.orderId}</span>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Payment ID:</span>
                      <span className="fw-medium">
                        {orderDetails.paymentId}
                      </span>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Date:</span>
                      <span className="fw-medium">{orderDetails.date}</span>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Amount:</span>
                      <span className="fw-bold text-success h6 mb-0">
                        ₹{orderDetails.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Items Summary */}
              <div className={`${styles.card} bg-secondary bg-opacity-10 border-0 p-4 mb-4`}>
                <h6 className="fw-semibold mb-3">Items Ordered</h6>
                {orderDetails.items.map((item, index) => (
                  <div
                    key={index}
                    className="d-flex justify-content-between align-items-center mb-2"
                  >
                    <span>{item.name}</span>
                    <span className="fw-medium">
                      ₹{item.price.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
            {status === "success" && (
              <>
                <Link
                  href="/manage/user/booking-history"
                  className={`btn ${styles.primaryButton}`}
                >
                  <i className="fas fa-history me-2"></i>
                  View Bookings
                </Link>
                <button
                  className={`btn ${styles.secondaryButton}`}
                  onClick={() => window.print()}
                >
                  <i className="fas fa-print me-2"></i>
                  Print Receipt
                </button>
              </>
            )}

            {status === "failed" && (
              <>
                <Link
                  href="/manage/user/checkout"
                  className={`btn ${styles.primaryButton}`}
                >
                  <i className="fas fa-redo me-2"></i>
                  Try Again
                </Link>
                <Link
                  href="/manage/user/cart"
                  className={`btn ${styles.secondaryButton}`}
                >
                  <i className="fas fa-shopping-cart me-2"></i>
                  Back to Cart
                </Link>
              </>
            )}

            {status === "pending" && (
              <Link
                href="/manage/user/booking-history"
                className={`btn ${styles.primaryButton}`}
              >
                <i className="fas fa-eye me-2"></i>
                Track Status
              </Link>
            )}

            <Link href="/" className={`btn ${styles.secondaryButton}`}>
              <i className="fas fa-home me-2"></i>
              Continue Shopping
            </Link>
          </div>

          {/* Additional Actions */}
          {status === "success" && (
            <div className="pt-4 border-top ">
              <h6 className="fw-semibold mb-3">What's Next?</h6>
              <div className="row g-3 text-start">
                <div className="col-md-6">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-envelope text-primary"></i>
                    <p>Confirmation email sent</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-mobile-alt text-success"></i>
                    <p>SMS updates enabled</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-calendar-check text-info"></i>
                    <p>Check-in instructions coming</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-headset text-warning"></i>
                    <p>24/7 support available</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Contact Support (for failed/unknown status) */}
          {(status === "failed" || status === "unknown") && (
            <div className="pt-4 border-top">
              <h6 className="fw-semibold mb-3">Need Help?</h6>
              <div className="row g-3 text-center">
                <div className="col-md-4">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-phone text-primary"></i>
                    <small>Call: 1800-123-456</small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-envelope text-info"></i>
                    <small>support@travel.com</small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className={styles.trustBadge}>
                    <i className="fas fa-comments text-success"></i>
                    <small>Live Chat</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Thank You Message for Success */}
        {status === "success" && (
          <div className="mt-4">
            <p className="text-muted">
              <i className="fas fa-heart text-danger me-2"></i>
              Thank you for choosing us for your travel needs!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
