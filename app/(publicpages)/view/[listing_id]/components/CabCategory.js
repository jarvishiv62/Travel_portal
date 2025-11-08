"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { cabVehicles, cabFeatures, popularRoutes } from "../constants/cabData";
import { calculateCabPrice } from "../utils/pricing";

export default function CabCategory({ onBookingUpdate }) {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [tripType, setTripType] = useState("one-way");
  const [activeTab, setActiveTab] = useState("vehicles");
  const [bookingDetails, setBookingDetails] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: 1,
  });
  const [errors, setErrors] = useState({});

  // Update parent component with booking data

  useEffect(() => {
    if (selectedVehicle) {
      const vehicle = cabVehicles.find((v) => v.id === selectedVehicle);
      const totalPrice = calculateCabPrice(vehicle.basePrice, tripType);

      onBookingUpdate({
        basePrice: vehicle.basePrice,
        totalPrice,
        features: vehicle.features,
        selectedVehicle: vehicle.name,
        tripType,
      });
    }
  }, [selectedVehicle, tripType, onBookingUpdate]);

  const handleBookingChange = (field, value) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
    setBookingDetails((prev) => ({ ...prev, [field]: value }));
  };


  return (
    <div className="cab-category-section">
      {/* Trip Type Selection */}
      <div className="mb-4">
        <div className="travel-card p-4">
          <h4 className="mb-3">
            <i className="fas fa-car me-2"></i>Premium Cab Service
          </h4>
          <p className="text-muted mb-4">
            Travel in comfort with our professional drivers and well-maintained
            vehicles
          </p>

          <div className="row g-3">
            <div className="col-12">
              <div className="btn-group w-100" role="group">
                {[
                  {
                    id: "one-way",
                    icon: "fas fa-arrow-right",
                    label: "One Way",
                  },
                  {
                    id: "round-trip",
                    icon: "fas fa-exchange-alt",
                    label: "Round Trip",
                  },
                  { id: "hourly", icon: "fas fa-clock", label: "Hourly" },
                ].map((type) => (
                  <label key={type.id} className="btn btn-outline-primary">
                    <input
                      type="radio"
                      className="btn-check"
                      checked={tripType === type.id}
                      onChange={() => setTripType(type.id)}
                    />
                    <i className={`${type.icon} me-2`}></i>
                    {type.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label">Pickup Location</label>
              <input
                type="text"
                className={`form-control ${errors.pickup ? "is-invalid" : ""}`}
                placeholder="Enter pickup address"
                value={bookingDetails.pickup}
                onChange={(e) => handleBookingChange("pickup", e.target.value)}
              />
              {errors.pickup && (
                <div className="invalid-feedback">{errors.pickup}</div>
              )}
            </div>
            <div className="col-md-6">
              <label className="form-label">Drop Location</label>
              <input
                type="text"
                className={`form-control ${errors.dropoff ? "is-invalid" : ""}`}
                placeholder="Enter destination"
                value={bookingDetails.dropoff}
                onChange={(e) => handleBookingChange("dropoff", e.target.value)}
              />
              {errors.dropoff && (
                <div className="invalid-feedback">{errors.dropoff}</div>
              )}
            </div>
            <div className="col-md-4">
              <label className="form-label">Pickup Date</label>
              <input
                type="date"
                className={`form-control ${errors.date ? "is-invalid" : ""}`}
                value={bookingDetails.date}
                onChange={(e) => handleBookingChange("date", e.target.value)}
              />
              {errors.date && (
                <div className="invalid-feedback">{errors.date}</div>
              )}
            </div>
            <div className="col-md-4">
              <label className="form-label">Pickup Time</label>
              <input
                type="time"
                className={`form-control ${errors.time ? "is-invalid" : ""}`}
                value={bookingDetails.time}
                onChange={(e) => handleBookingChange("time", e.target.value)}
              />
              {errors.time && (
                <div className="invalid-feedback">{errors.time}</div>
              )}
            </div>
            <div className="col-md-4">
              <label className="form-label">Passengers</label>
              <select
                className="form-select"
                value={bookingDetails.passengers}
                onChange={(e) =>
                  handleBookingChange("passengers", e.target.value)
                }
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Passenger{num > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-4">
        <ul className="nav nav-pills nav-fill">
          {[
            { id: "vehicles", icon: "fas fa-car", label: "Vehicles" },
            { id: "features", icon: "fas fa-shield-alt", label: "Features" },
            { id: "routes", icon: "fas fa-route", label: "Popular Routes" },
          ].map((tab) => (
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
        {/* Vehicles Tab */}
        {activeTab === "vehicles" && (
          <div className="fade-in">
            <h3 className="mb-4">Choose Your Vehicle</h3>
            <div className="row g-3">
              {cabVehicles.map((vehicle) => (
                <div key={vehicle.id} className="col-lg-6">
                  <div
                    className={`travel-card h-100 ${
                      selectedVehicle === vehicle.id ? "border-primary" : ""
                    }`}
                  >
                    <Image
                      width={300}
                      height={200}
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="travel-card-img"
                    />
                    <div className="travel-card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="travel-card-title">{vehicle.name}</h5>
                        <span className="badge bg-success">Available</span>
                      </div>

                      <p className="text-muted mb-2">{vehicle.model}</p>
                      <p className="travel-card-text">{vehicle.description}</p>

                      <div className="row g-2 mb-3">
                        <div className="col-6">
                          <small className="text-muted d-block">Capacity</small>
                          <span>{vehicle.capacity}</span>
                        </div>
                        <div className="col-6">
                          <small className="text-muted d-block">Luggage</small>
                          <span>{vehicle.luggage}</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        {vehicle.features.map((feature, index) => (
                          <span
                            key={index}
                            className="badge bg-light text-dark me-1 mb-1"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <span className="h5 text-success mb-0">
                            ₹{vehicle.basePrice.toLocaleString()}
                          </span>
                          <small className="text-muted d-block">
                            Base fare
                          </small>
                        </div>
                        <button
                          className={`btn ${
                            selectedVehicle === vehicle.id
                              ? "btn-primary"
                              : "btn-outline-primary"
                          } btn-sm`}
                          onClick={() =>
                            setSelectedVehicle(
                              selectedVehicle === vehicle.id ? null : vehicle.id
                            )
                          }
                        >
                          {selectedVehicle === vehicle.id
                            ? "Selected"
                            : "Select Vehicle"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features Tab */}
        {activeTab === "features" && (
          <div className="fade-in">
            <h3 className="mb-4">Service Features</h3>
            {cabFeatures.map((feature, index) => (
              <div key={index} className="mb-4">
                <h5 className="text-primary mb-3">{feature.category}</h5>
                <div className="row g-3">
                  {feature.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="col-md-6">
                      <div className="feature-box h-100">
                        <div className="amenity-icon mb-3">{item.icon}</div>
                        <h6>{item.name}</h6>
                        <p className="text-muted mb-0">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Popular Routes Tab */}
        {activeTab === "routes" && (
          <div className="fade-in">
            <h3 className="mb-4">Popular Routes</h3>
            <div className="row g-3">
              {popularRoutes.map((route, index) => (
                <div key={index} className="col-md-6">
                  <div className="travel-card p-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="flex-grow-1">
                        <h6 className="mb-1">{route.from}</h6>
                        <div className="text-center my-2">
                          <i className="fas fa-arrow-down text-primary"></i>
                        </div>
                        <h6 className="mb-2">{route.to}</h6>
                      </div>
                      <div className="text-end">
                        <span className="h6 text-success">₹{route.price}</span>
                        <small className="text-muted d-block">
                          {route.duration}
                        </small>
                      </div>
                    </div>
                    <button className="btn btn-outline-primary btn-sm w-100">
                      Book This Route
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
