// ReviewSection component will be implemented here

// components/shared/ReviewSection.js
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function ReviewSection({ listingId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching reviews
    setTimeout(() => {
      setReviews([
        {
          id: 1,
          name: "Priya Sharma",
          rating: 5,
          date: "2 weeks ago",
          comment: "Absolutely stunning! The service was impeccable.",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&q=80",
        },
        {
          id: 2,
          name: "Rahul Gupta", 
          rating: 4,
          date: "1 month ago",
          comment: "Great location and facilities. Highly recommended!",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        },
      ]);
      setLoading(false);
    }, 500);
  }, [listingId]);

  if (loading) {
    return <div className="placeholder" style={{ height: "200px" }}></div>;
  }

  return (
    <div className="section">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Guest Reviews ({reviews.length})</h3>
        <button className="btn btn-outline-primary">
          <i className="fas fa-pen me-2"></i>Write a Review
        </button>
      </div>

      <div className="review-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-item mb-4 p-3 border rounded">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div className="d-flex align-items-center">
                <Image
                  width={40}
                  height={40}
                  src={review.avatar}
                  alt={review.name}
                  className="rounded-circle me-3"
                />
                <div>
                  <div className="fw-medium">{review.name}</div>
                  <div className="text-muted small">{review.date}</div>
                </div>
              </div>
              <div className="text-warning">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
            </div>
            <p className="mb-0">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
