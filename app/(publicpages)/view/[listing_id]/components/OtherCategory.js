"use client";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { calculateTourPrice } from "../utils/pricing";

export default function OtherCategory({ onBookingUpdate }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [activeTab, setActiveTab] = useState("options");
  const [bookingDetails, setBookingDetails] = useState({
    date: "",
    time: "",
    participants: 1,
    specialRequests: "",
  });

  const basePrice = 2500;

  const activityOptions = useMemo(() => [
    {
      id: 1,
      name: "Guided Tour",
      duration: "4 hours",
      groupSize: "Up to 10 people",
      basePrice: basePrice,
      originalPrice: basePrice + 500,
      features: [
        "Professional guide",
        "Entrance fees included",
        "Local insights",
      ],
      image: "https://picsum.photos/400/300?random=50",
      description:
        "Explore the best sights with our knowledgeable local guides",
    },
    {
      id: 2,
      name: "Adventure Package",
      duration: "Full day",
      groupSize: "Up to 8 people",
      basePrice: basePrice + 1000,
      originalPrice: basePrice + 1500,
      features: ["Equipment provided", "Lunch included", "Transportation"],
      image: "https://picsum.photos/400/300?random=51",
      description: "Thrilling activities for adventure seekers",
    },
    {
      id: 3,
      name: "Cultural Experience",
      duration: "6 hours",
      groupSize: "Up to 12 people",
      basePrice: basePrice + 800,
      originalPrice: basePrice + 1200,
      features: ["Local cuisine tasting", "Cultural performances", "Souvenir"],
      image: "https://picsum.photos/400/300?random=52",
      description: "Immerse yourself in local traditions and customs",
    },
  ], [basePrice]);

  // Update parent component with booking data
  useEffect(() => {
    if (selectedOption) {
      const option = activityOptions.find((o) => o.id === selectedOption);
      const totalPrice = calculateTourPrice(
        option.basePrice,
        bookingDetails.participants
      );

      onBookingUpdate({
        basePrice: option.basePrice,
        originalPrice: option.originalPrice,
        totalPrice,
        features: option.features,
        selectedOption: option.name,
        participants: bookingDetails.participants,
      });
    }
  }, [selectedOption, bookingDetails.participants, onBookingUpdate, activityOptions]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking details:", {
      ...bookingDetails,
      option: selectedOption,
    });
  };

  const tabConfig = [
    { id: "options", icon: "fas fa-list-ul", label: "Options" },
    { id: "details", icon: "fas fa-info-circle", label: "Details" },
    { id: "reviews", icon: "fas fa-star", label: "Reviews" },
  ];

  return (
    <div className="activity-category-section">
      {/* Header */}
      <div className="mb-4">
        <h2 className="mb-2">Adventure & Cultural Experiences</h2>
        <p className="text-muted mb-3">
          Choose from our curated selection of tours and activities designed to
          give you the best local experience
        </p>
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex align-items-center">
            <span className="text-warning me-2">★★★★★</span>
            <span className="fw-medium">4.6</span>
            <span className="text-muted ms-1">(89 reviews)</span>
          </div>
          <span className="badge bg-success">Available Today</span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-4">
        <ul className="nav nav-pills nav-fill">
          {tabConfig.map((tab) => (
            <li key={tab.id} className="nav-item">
              <button
                className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={`${tab.icon} me-2`}></i>
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Options Tab */}
        {activeTab === "options" && (
          <div className="fade-in">
            <h3 className="mb-4">Available Options</h3>
            <div className="row g-4">
              {activityOptions.map((option) => (
                <div key={option.id} className="col-12">
                  <div
                    className={`travel-card ${
                      selectedOption === option.id ? "border-primary" : ""
                    }`}
                    onClick={() => setSelectedOption(option.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="row g-0">
                      <div className="col-md-4">
                        <Image
                          width={400}
                          height={300}
                          src={option.image}
                          alt={option.name}
                          className="img-fluid h-100 w-100"
                          style={{
                            objectFit: "cover",
                            borderRadius: "8px 0 0 8px",
                          }}
                        />
                      </div>
                      <div className="col-md-8">
                        <div className="card-body">
                          <div className="row">
                            <div className="col-md-8">
                              <h5 className="card-title">{option.name}</h5>
                              <p className="text-muted">
                                {option.duration} • {option.groupSize}
                              </p>
                              <p className="mb-2">{option.description}</p>
                              <div className="mb-2">
                                {option.features.map((feature, index) => (
                                  <span
                                    key={index}
                                    className="badge bg-light text-dark me-1 mb-1"
                                  >
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="col-md-4 text-md-end">
                              <div className="mb-2">
                                {option.originalPrice && (
                                  <span className="text-muted text-decoration-line-through d-block">
                                    ₹{option.originalPrice.toLocaleString()}
                                  </span>
                                )}
                                <span className="h5 text-success">
                                  ₹{option.basePrice.toLocaleString()}
                                </span>
                              </div>
                              <span className="badge bg-success">
                                Available
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Details Tab */}
        {activeTab === "details" && (
          <div className="fade-in">
            <h3 className="mb-4">Activity Details</h3>
            <div className="travel-card">
              <h5>What's Included</h5>
              <ul>
                <li>Professional guide services</li>
                <li>All necessary equipment (where applicable)</li>
                <li>Entrance fees to all locations</li>
                <li>Bottled water and snacks</li>
              </ul>

              <h5 className="mt-4">What to Bring</h5>
              <ul>
                <li>Comfortable walking shoes</li>
                <li>Weather-appropriate clothing</li>
                <li>Camera or smartphone for photos</li>
                <li>Sun protection (hat, sunscreen, sunglasses)</li>
              </ul>

              <h5 className="mt-4">Important Information</h5>
              <ul>
                <li>Minimum age requirement applies</li>
                <li>Not wheelchair accessible</li>
                <li>Moderate physical fitness level required</li>
              </ul>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="fade-in">
            <h3 className="mb-4">Customer Reviews</h3>
            <div className="travel-card">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <span className="h4 mb-0">4.8</span>
                  <span className="text-muted">/5</span>
                  <div className="text-warning">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                  <p className="text-muted small">Based on 124 reviews</p>
                </div>
                <button className="btn btn-primary">
                  <i className="fas fa-pen me-2"></i>Write a Review
                </button>
              </div>

              <div className="review-item border-bottom pb-3 mb-3">
                <div className="d-flex justify-content-between">
                  <h6>John D.</h6>
                  <div className="text-warning">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                </div>
                <p className="mb-1">Amazing experience!</p>
                <p className="text-muted small">2 days ago</p>
              </div>

              <div className="review-item">
                <div className="d-flex justify-content-between">
                  <h6>Sarah M.</h6>
                  <div className="text-warning">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                </div>
                <p className="mb-1">Highly recommended!</p>
                <p className="text-muted small">1 week ago</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Form */}
      <div className="travel-card mt-4">
        <h4>Book Your Experience</h4>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-control"
                name="date"
                value={bookingDetails.date}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Time</label>
              <input
                type="time"
                className="form-control"
                name="time"
                value={bookingDetails.time}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Number of Participants</label>
              <select
                className="form-select"
                name="participants"
                value={bookingDetails.participants}
                onChange={handleInputChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "person" : "people"}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-12 mb-3">
              <label className="form-label">Special Requests (Optional)</label>
              <textarea
                className="form-control"
                name="specialRequests"
                rows="3"
                value={bookingDetails.specialRequests}
                onChange={handleInputChange}
                placeholder="Any special requirements or requests?"
              ></textarea>
            </div>
            <div className="col-12">
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={!selectedOption}
              >
                Book Now
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
