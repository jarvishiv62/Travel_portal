"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../user.module.css";

export default function BookingHistoryPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filteredBookings, setFilteredBookings] = useState([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockBookings = [
        {
          id: "ORD-2024-001",
          date: "2024-08-25",
          title: "Premium Ocean View Resort",
          category: "Hotel",
          location: "Goa, India",
          amount: 15187,
          status: "confirmed",
          checkIn: "2024-09-01",
          checkOut: "2024-09-03",
          guests: 2,
          image: "https://picsum.photos/100/80?random=1",
        },
        {
          id: "ORD-2024-002",
          date: "2024-08-20",
          title: "Mumbai to Delhi Flight",
          category: "Flight",
          location: "Mumbai - Delhi",
          amount: 8500,
          status: "completed",
          checkIn: "2024-08-22",
          checkOut: null,
          guests: 1,
          image: "https://picsum.photos/100/80?random=2",
        },
        {
          id: "ORD-2024-003",
          date: "2024-08-15",
          title: "City Tour Package",
          category: "Tour",
          location: "Jaipur, Rajasthan",
          amount: 12000,
          status: "cancelled",
          checkIn: "2024-08-18",
          checkOut: "2024-08-20",
          guests: 4,
          image: "https://picsum.photos/100/80?random=3",
        },
        {
          id: "ORD-2024-004",
          date: "2024-08-10",
          title: "Airport Transfer",
          category: "Transport",
          location: "Bangalore Airport",
          amount: 800,
          status: "pending",
          checkIn: "2024-09-05",
          checkOut: null,
          guests: 2,
          image: "https://picsum.photos/100/80?random=4",
        },
      ];
      setBookings(mockBookings);
      setFilteredBookings(mockBookings);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (filterStatus === "all") {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(
        bookings.filter((booking) => booking.status === filterStatus)
      );
    }
  }, [filterStatus, bookings]);

  const getStatusText = (status) => {
    const statusMap = {
      confirmed: "Confirmed",
      pending: "Pending",
      completed: "Completed",
      cancelled: "Cancelled",
    };
    return statusMap[status] || status;
  };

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
            <Link href="/manage" className={styles.breadcrumbLink}>Dashboard</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Booking History</li>
        </ol>
      </nav>

      <div className={styles.header}>
        <h1 className={styles.sectionTitle}>
          <i className="fas fa-history me-2"></i>
          My Bookings
        </h1>
        <select
          className={`form-select ${styles.select}`}
          style={{ width: '200px' }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Bookings</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {filteredBookings.length === 0 ? (
        <div className={`${styles.card} ${styles.fadeIn}`}>
          <div className={styles.emptyState}>
            <i className="fas fa-calendar-times"></i>
            <h3>No bookings found</h3>
            <p>You haven't made any bookings yet or no bookings match your filter.</p>
            <Link href="/" className={styles.primaryButton}>
              <i className="fas fa-plus me-2"></i>
              Start Booking
            </Link>
          </div>
        </div>
      ) : (
        <div className={`${styles.bookingList} ${styles.fadeIn}`}>
          {filteredBookings.map((booking) => (
            <div key={booking.id} className={styles.bookingCard}>
              <div className={styles.bookingImage}>
                <Image
                  src={booking.image}
                  alt={booking.title}
                  width={120}
                  height={90}
                  className="rounded"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            
              <div className={styles.bookingInfo}>
                <h3>{booking.title}</h3>
                <div className={styles.bookingMeta}>
                  <span className={styles.category}>{booking.category}</span>
                  <span className="text-muted">
                    <i className="fas fa-map-marker-alt me-1"></i>
                    {booking.location}
                  </span>
                </div>
                <div className={styles.bookingDetails}>
                  <div>
                    <small>Order ID</small>
                    <p>{booking.id}</p>
                  </div>
                  <div>
                    <small>Booked on</small>
                    <p>{new Date(booking.date).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            
              <div className={styles.bookingDates}>
                <small>Check-in</small>
                <p>{new Date(booking.checkIn).toLocaleDateString()}</p>
                {booking.checkOut && (
                  <>
                    <small className="mt-2">Check-out</small>
                    <p>{new Date(booking.checkOut).toLocaleDateString()}</p>
                  </>
                )}
              </div>
            
              <div className={styles.bookingGuests}>
                <small>Guests</small>
                <p>{booking.guests} {booking.guests > 1 ? 'People' : 'Person'}</p>
                <span className={`${styles.statusBadge} ${styles[booking.status]}`}>
                  {getStatusText(booking.status)}
                </span>
              </div>
            
              <div className={styles.bookingActions}>
                <div className={styles.bookingPrice}>
                  <small>Total Amount</small>
                  <p>₹{booking.amount.toLocaleString('en-IN')}</p>
                </div>
                <div className={styles.actionButtons}>
                  <button className={`btn ${styles.secondaryButton}`}>
                    <i className="fas fa-eye me-1"></i>
                    View
                  </button>
                  {booking.status === 'pending' && (
                    <button className={`btn ${styles.dangerButton}`}>
                      <i className="fas fa-times me-1"></i>
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}