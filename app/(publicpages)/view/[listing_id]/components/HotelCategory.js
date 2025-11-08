"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { defaultRoomTypes, hotelFacilities } from "../constants/hotelData";
import { calculateHotelPrice } from "../utils/pricing";

export default function HotelCategory({ listing, onBookingUpdate }) {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [activeTab, setActiveTab] = useState("rooms");
  const [guests] = useState({ adults: 2, children: 0 });

  const nearbyAttractions = [
    { name: "Calangute Beach", distance: "2.5 km", type: "Beach" },
    { name: "Fort Aguada", distance: "5.2 km", type: "Historical Site" },
    { name: "Saturday Night Market", distance: "8.1 km", type: "Shopping" },
    {
      name: "Basilica of Bom Jesus",
      distance: "12.3 km",
      type: "Religious Site",
    },
  ];

  // Update parent component with booking data
  useEffect(() => {
    if (selectedRoom) {
      const room = defaultRoomTypes.find((r) => r.id === selectedRoom);
      const totalPrice = calculateHotelPrice(
        room.basePrice,
        2,
        guests.adults + guests.children
      );

      onBookingUpdate({
        basePrice: room.basePrice,
        originalPrice: room.originalPrice,
        totalPrice,
        features: room.features,
        selectedRoom: room.name,
      });
    }
  }, [selectedRoom, guests, onBookingUpdate]);

  const tabConfig = [
    { id: "rooms", icon: "fas fa-bed", label: "Rooms" },
    { id: "facilities", icon: "fas fa-swimming-pool", label: "Facilities" },
    { id: "location", icon: "fas fa-map-marker-alt", label: "Location" },
    { id: "policies", icon: "fas fa-file-contract", label: "Policies" },
  ];

  return (
    <div className="hotel-category-section">
      {/* Header */}
      <div className="mb-4">
        <h2 className="mb-2">Premium Ocean View Resort</h2>
        <p className="text-muted mb-3">
          Experience luxury and comfort with breathtaking ocean views and
          world-class amenities
        </p>
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex align-items-center">
            <span className="text-warning me-2">★★★★★</span>
            <span className="fw-medium">4.7</span>
            <span className="text-muted ms-1">(342 reviews)</span>
          </div>
          <div className="d-flex align-items-center text-muted">
            <i className="fas fa-map-marker-alt me-1"></i>
            <span>Goa, India</span>
          </div>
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
        {/* Rooms Tab */}
        {activeTab === "rooms" && (
          <div className="fade-in">
            <h3 className="mb-4">Available Rooms</h3>
            <div className="row g-3">
              {defaultRoomTypes.map((room) => (
                <div key={room.id} className="col-12">
                  <div
                    className={`travel-card ${
                      selectedRoom === room.id ? "border-primary" : ""
                    }`}
                  >
                    <div className="row g-0">
                      <div className="col-md-4">
                        <Image
                          width={400}
                          height={300}
                          src={room.image}
                          alt={room.name}
                          className="img-fluid h-100 w-100"
                          style={{
                            objectFit: "cover",
                            borderRadius: "8px 0 0 8px",
                          }}
                        />
                      </div>
                      <div className="col-md-8">
                        <div className="card-body p-3">
                          <div className="row">
                            <div className="col-md-8">
                              <h5 className="card-title">{room.name}</h5>
                              <p className="text-muted mb-2">
                                {room.size} • {room.capacity}
                              </p>
                              <div className="mb-3">
                                {room.features.map((feature, index) => (
                                  <span
                                    key={index}
                                    className="badge bg-light text-dark me-1 mb-1"
                                  >
                                    {feature}
                                  </span>
                                ))}
                              </div>
                              <p className="text-success mb-0">
                                <i className="fas fa-check-circle me-1"></i>
                                {room.available} rooms available
                              </p>
                            </div>
                            <div className="col-md-4 text-md-end">
                              <div className="mb-2">
                                {room.originalPrice && (
                                  <span className="text-muted text-decoration-line-through d-block">
                                    ₹{room.originalPrice.toLocaleString()}
                                  </span>
                                )}
                                <span className="h5 text-success">
                                  ₹{room.basePrice.toLocaleString()}
                                </span>
                                <small className="text-muted d-block">
                                  /night
                                </small>
                              </div>
                              <button
                                className={`btn ${
                                  selectedRoom === room.id
                                    ? "btn-primary"
                                    : "btn-outline-primary"
                                } btn-sm w-100`}
                                onClick={() =>
                                  setSelectedRoom(
                                    selectedRoom === room.id ? null : room.id
                                  )
                                }
                              >
                                {selectedRoom === room.id
                                  ? "Selected"
                                  : "Select Room"}
                              </button>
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

        {/* Facilities Tab */}
        {activeTab === "facilities" && (
          <div className="fade-in">
            <h3 className="mb-4">Hotel Facilities</h3>
            <div className="row g-4">
              {hotelFacilities.map((category, index) => (
                <div key={index} className="col-md-6">
                  <div className="travel-card h-100">
                    <h5 className="mb-3">{category.category}</h5>
                    <ul className="list-unstyled">
                      {category.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="mb-3 d-flex align-items-start"
                        >
                          <span className="me-2 fs-5">{item.icon}</span>
                          <div>
                            <h6 className="mb-0">{item.name}</h6>
                            <p className="text-muted small mb-0">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Location Tab */}
        {activeTab === "location" && (
          <div className="fade-in">
            <div className="row">
              <div className="col-md-8">
                <div className="travel-card mb-4">
                  <h5 className="mb-3">Location</h5>
                  <p className="text-muted">
                    <i className="fas fa-map-marker-alt text-danger me-2"></i>
                    {listing.address}
                  </p>
                  <div className="ratio ratio-16x9 mb-4">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3840.0!2d73.0!3d15.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDAwJzAwLjAiTiA3M8KwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      title="Hotel Location"
                    ></iframe>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="travel-card h-100">
                  <h5 className="mb-3">Nearby Attractions</h5>
                  <ul className="list-unstyled">
                    {nearbyAttractions.map((attraction, index) => (
                      <li key={index} className="mb-3 pb-2 border-bottom">
                        <div className="d-flex justify-content-between">
                          <h6 className="mb-1">{attraction.name}</h6>
                          <span className="badge bg-light text-dark">
                            {attraction.distance}
                          </span>
                        </div>
                        <p className="text-muted small mb-0">
                          {attraction.type}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Policies Tab */}
        {activeTab === "policies" && (
          <div className="fade-in">
            <div className="travel-card">
              <h3 className="mb-4">Hotel Policies</h3>

              <div className="mb-4">
                <h5>
                  <i className="fas fa-sign-in-alt me-2 text-primary"></i>
                  Check-in/Check-out
                </h5>
                <ul className="list-unstyled ms-4">
                  <li className="mb-2">• Check-in: 2:00 PM</li>
                  <li className="mb-2">• Check-out: 12:00 PM</li>
                  <li>
                    • Early check-in and late check-out subject to availability
                  </li>
                </ul>
              </div>

              <div className="mb-4">
                <h5>
                  <i className="fas fa-utensils me-2 text-primary"></i>Dining
                </h5>
                <ul className="list-unstyled ms-4">
                  <li className="mb-2">
                    • Complimentary breakfast from 7:00 AM to 10:30 AM
                  </li>
                  <li>• Room service available 24/7</li>
                </ul>
              </div>

              <div className="mb-4">
                <h5>
                  <i className="fas fa-ban me-2 text-primary"></i>Restrictions
                </h5>
                <ul className="list-unstyled ms-4">
                  <li className="mb-2">• No pets allowed</li>
                  <li>
                    • No smoking in rooms (designated smoking areas available)
                  </li>
                </ul>
              </div>

              <div className="alert alert-info">
                <i className="fas fa-info-circle me-2"></i>
                For any special requests or additional information, please
                contact our reservations team.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
