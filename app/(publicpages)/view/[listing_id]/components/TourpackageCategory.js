"use client";
import { useState, useEffect } from "react";
import {
  defaultItinerary,
  packageInclusions,
  packageExclusions,
} from "../constants/tourData";
import { calculateTourPrice } from "../utils/pricing";
import {
  commonTermsAndConditions,
  cancellationPolicy,
} from "../constants/commonData";

export default function TourpackageCategory({ onBookingUpdate }) {
  const [activeTab, setActiveTab] = useState("itinerary");
  const [selectedDay, setSelectedDay] = useState(1);
  const [participants] = useState(2);

  const basePrice = 12500;
  const originalPrice = 15000;

  const pricing = {
    basePrice: basePrice,
    singleSupplement: 1500,
    childWithBed: 0.7 * basePrice,
    childWithoutBed: 0.5 * basePrice,
    infant: 0.1 * basePrice,
    taxes: 0.18 * basePrice,
  };

  // Update parent component with booking data
  useEffect(() => {
    const totalPrice = calculateTourPrice(basePrice, participants);

    onBookingUpdate({
      basePrice,
      originalPrice,
      totalPrice,
      features: [
        "3 Days 2 Nights",
        "All Meals Included",
        "Professional Guide",
        "AC Transportation",
      ],
      selectedPackage: "Exotic Goa Tour Package",
      participants,
    });
  }, [participants, onBookingUpdate]);

  const tabConfig = [
    { id: "itinerary", icon: "fas fa-route", label: "Itinerary" },
    { id: "inclusions", icon: "fas fa-check-circle", label: "Inclusions" },
    { id: "pricing", icon: "fas fa-tag", label: "Pricing" },
    { id: "terms", icon: "fas fa-file-contract", label: "Terms" },
  ];

  return (
    <div className="tourpackage-category-section">
      {/* Header */}
      <div className="mb-4">
        <h2 className="mb-2">Exotic Goa Tour Package</h2>
        <p className="text-muted mb-3">
          Experience the best of Goa with our comprehensive tour package
          including comfortable stays, delicious meals, and guided tours to all
          major attractions.
        </p>
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex align-items-center">
            <span className="text-warning me-2">★★★★★</span>
            <span className="fw-medium">4.8</span>
            <span className="text-muted ms-1">(215 reviews)</span>
          </div>
          <div className="d-flex align-items-center text-muted">
            <i className="fas fa-map-marker-alt me-1"></i>
            <span>Goa Tour Circuit, India</span>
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
        {/* Itinerary Tab */}
        {activeTab === "itinerary" && (
          <div className="fade-in">
            <h3 className="mb-4">Tour Itinerary</h3>
            <div className="row">
              <div className="col-md-4">
                <div className="list-group">
                  {defaultItinerary.map((day) => (
                    <button
                      key={day.day}
                      className={`list-group-item list-group-item-action ${
                        selectedDay === day.day ? "active" : ""
                      }`}
                      onClick={() => setSelectedDay(day.day)}
                    >
                      <strong>Day {day.day}:</strong> {day.title}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-md-8">
                <div className="card">
                  <div className="card-body">
                    <h4 className="card-title">
                      Day {selectedDay}:{" "}
                      {
                        defaultItinerary.find((d) => d.day === selectedDay)
                          ?.title
                      }
                    </h4>
                    <p className="card-text">
                      {
                        defaultItinerary.find((d) => d.day === selectedDay)
                          ?.description
                      }
                    </p>
                    <h6>Activities:</h6>
                    <ul>
                      {defaultItinerary
                        .find((d) => d.day === selectedDay)
                        ?.activities.map((activity, index) => (
                          <li key={index}>{activity}</li>
                        ))}
                    </ul>
                    <div className="row mt-3">
                      <div className="col-md-6">
                        <strong>Meals:</strong>{" "}
                        {
                          defaultItinerary.find((d) => d.day === selectedDay)
                            ?.meals
                        }
                      </div>
                      <div className="col-md-6">
                        <strong>Accommodation:</strong>{" "}
                        {defaultItinerary.find((d) => d.day === selectedDay)
                          ?.accommodation || "Not included"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Inclusions Tab */}
        {activeTab === "inclusions" && (
          <div className="fade-in">
            <h3 className="mb-4">Package Inclusions & Exclusions</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="card mb-4">
                  <div className="card-header bg-success text-white">
                    <h5 className="mb-0">What's Included</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      {packageInclusions.map((item, index) => (
                        <li key={index} className="list-group-item">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card mb-4">
                  <div className="card-header bg-danger text-white">
                    <h5 className="mb-0">What's Not Included</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      {packageExclusions.map((item, index) => (
                        <li key={index} className="list-group-item">
                          <i className="fas fa-times-circle text-danger me-2"></i>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pricing Tab */}
        {activeTab === "pricing" && (
          <div className="fade-in">
            <h3 className="mb-4">Pricing Details</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="card mb-4">
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Price Per Person</h5>
                  </div>
                  <div className="card-body">
                    <table className="table">
                      <tbody>
                        <tr>
                          <td>Adult (Double Occupancy)</td>
                          <td className="text-end">
                            ₹{pricing.basePrice.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td>Single Supplement</td>
                          <td className="text-end">
                            ₹{pricing.singleSupplement.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td>Child (5-12 years with bed)</td>
                          <td className="text-end">
                            ₹{pricing.childWithBed.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td>Child (5-12 years without bed)</td>
                          <td className="text-end">
                            ₹{pricing.childWithoutBed.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td>Infant (Below 5 years)</td>
                          <td className="text-end">
                            ₹{pricing.infant.toLocaleString()}
                          </td>
                        </tr>
                        <tr className="table-active">
                          <td>
                            <strong>Total Taxes</strong>
                          </td>
                          <td className="text-end">
                            <strong>₹{pricing.taxes.toLocaleString()}</strong>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card">
                  <div className="card-header bg-info text-white">
                    <h5 className="mb-0">Why Book With Us?</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        Best Price Guarantee
                      </li>
                      <li className="list-group-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        No Hidden Charges
                      </li>
                      <li className="list-group-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        Instant Confirmation
                      </li>
                      <li className="list-group-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        24/7 Customer Support
                      </li>
                      <li className="list-group-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        Flexible Cancellation
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Terms Tab */}
        {activeTab === "terms" && (
          <div className="fade-in">
            <h3 className="mb-4">Terms & Conditions</h3>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Booking & Payment Terms</h5>
                <ul className="list-group list-group-flush mb-4">
                  {commonTermsAndConditions.map((term, index) => (
                    <li key={index} className="list-group-item">
                      <i className="fas fa-angle-right text-primary me-2"></i>
                      {term}
                    </li>
                  ))}
                </ul>

                <h5 className="card-title">Cancellation Policy</h5>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Cancellation Period</th>
                        <th>Cancellation Charges</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cancellationPolicy.map((policy, index) => (
                        <tr key={index}>
                          <td>{policy.period}</td>
                          <td>{policy.charges}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="alert alert-info mt-4">
                  <h6>Important Notes:</h6>
                  <ul className="mb-0">
                    <li>
                      Check-in time at the hotel is 2:00 PM and check-out time
                      is 12:00 PM.
                    </li>
                    <li>
                      Early check-in and late check-out are subject to
                      availability and may incur additional charges.
                    </li>
                    <li>
                      The itinerary is subject to change due to weather
                      conditions, local events, or other unforeseen
                      circumstances.
                    </li>
                    <li>
                      Please carry valid photo identification (Passport/Driving
                      License/Voter ID) at the time of check-in.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
