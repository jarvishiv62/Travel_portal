"use client";
import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaPaperPlane,
  FaBuilding,
  FaIdCard,
  FaUserTie,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";
import styles from "../public.module.css";
import {
  COMPANY_NAME,
  COMPANY_EMAIL,
  COMPANY_ADDRESS,
  COMPANY_STATE,
  COMPANY_GSTIN,
  COMPANY_AUTHORITY,
} from "@/app/config";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email && !formData.phone) {
      newErrors.contact = "Please provide either an email or phone number";
    }

    if (formData.email && !formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email address";
    }

    if (formData.phone && formData.phone.length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Form submitted:", formData);

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: <FaMapMarkerAlt size={24} />,
      title: "Visit Our Office",
      content: `${COMPANY_ADDRESS}, ${COMPANY_STATE}`,
      subtext: "Open Monday to Friday, 9 AM - 6 PM",
    },
    {
      icon: <FaPhone size={24} />,
      title: "Call Us",
      content: "9876543210",
      subtext: "Available 24/7 for emergencies",
      link: "tel:9876543210",
    },
    {
      icon: <FaEnvelope size={24} />,
      title: "Email Us",
      content: COMPANY_EMAIL,
      subtext: "We reply within 2 hours",
      link: `mailto:${COMPANY_EMAIL}`,
    },
    {
      icon: <FaWhatsapp size={24} />,
      title: "WhatsApp",
      content: "9876543210",
      subtext: "Quick responses via WhatsApp",
      link: "https://wa.me/919876543210",
    },
  ];

  const companyInfo = [
    {
      icon: <FaBuilding size={20} />,
      label: "Company Name",
      value: COMPANY_NAME,
    },
    {
      icon: <FaIdCard size={20} />,
      label: "GSTIN",
      value: COMPANY_GSTIN,
    },
    {
      icon: <FaUserTie size={20} />,
      label: "Authorized Person",
      value: COMPANY_AUTHORITY,
    },
    {
      icon: <FaClock size={20} />,
      label: "Business Hours",
      value: "Mon-Fri: 9 AM - 6 PM, Sat: 10 AM - 4 PM",
    },
  ];

  return (
    <div className="bg-secondary bg-opacity-10 pt-5 py-5 mt-2">
      {/* Hero Section */}
      <section
        className={`${styles["page-header"]} text-white text-center py-5`}
      >
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-4">Get in Touch</h1>
              <p className="lead mb-0">
                Have questions about your next adventure? Our travel experts are
                here to help you plan the perfect trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 mb-5">
            {contactMethods.map((method, idx) => (
              <div key={idx} className="col-md-6 col-lg-3">
                <div className="card border-0 h-100 p-4 rounded-4 shadow-sm text-center">
                  <div
                    className={`${styles["contact-icon"]} bg-primary bg-opacity-10 text-primary mx-auto mb-3`}
                  >
                    {method.icon}
                  </div>
                  <h5 className="fw-bold mb-2">{method.title}</h5>
                  {method.link ? (
                    <a href={method.link} className="text-decoration-none">
                      <p className="mb-2 fw-semibold">{method.content}</p>
                    </a>
                  ) : (
                    <p className="mb-2 fw-semibold">{method.content}</p>
                  )}
                  <small className="text-muted">{method.subtext}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="bg-secondary bg-opacity-10 py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Form */}
            <div className="col-lg-12">
              <div className="card border-0 rounded-4 shadow-sm">
                <div className="card-body p-4 p-md-5">
                  <div className="mb-4">
                    <h3 className="fw-bold mb-2">Send us a Message</h3>
                    <p className="text-muted">
                      Fill out the form below and we'll get back to you as soon
                      as possible.
                    </p>
                  </div>

                  {submitStatus === "success" && (
                    <div className="alert alert-success border-0 rounded-3 mb-4">
                      <i className="bi bi-check-circle me-2"></i>
                      Thank you! Your message has been sent successfully. We'll
                      get back to you soon.
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="alert alert-danger border-0 rounded-3 mb-4">
                      <i className="bi bi-exclamation-circle me-2"></i>
                      There was an error sending your message. Please try again.
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      {/* Name */}
                      <div className="col-md-6">
                        <label
                          htmlFor="name"
                          className="form-label fw-semibold"
                        >
                          Full Name <span className="text-danger">*</span>
                        </label>
                        <div className="input-group">
                          <span className="input-group-text border-end-0 bg-light">
                            <i className="bi bi-person text-muted"></i>
                          </span>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`form-control border-start-0 bg-light ${
                              errors.name ? "is-invalid" : ""
                            }`}
                            placeholder="John Doe"
                            required
                          />
                        </div>
                        {errors.name && (
                          <div className="text-danger small mt-1">
                            {errors.name}
                          </div>
                        )}
                      </div>

                      {/* Email */}
                      <div className="col-md-6">
                        <label
                          htmlFor="email"
                          className="form-label fw-semibold"
                        >
                          Email Address
                          {!formData.phone && (
                            <span className="text-danger">*</span>
                          )}
                        </label>
                        <div className="input-group">
                          <span className="input-group-text border-end-0 bg-light">
                            <i className="bi bi-envelope text-muted"></i>
                          </span>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`form-control border-start-0 bg-light ${
                              errors.email ? "is-invalid" : ""
                            }`}
                            placeholder="your@email.com"
                          />
                        </div>
                        {errors.email && (
                          <div className="text-danger small mt-1">
                            {errors.email}
                          </div>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="col-md-6">
                        <label
                          htmlFor="phone"
                          className="form-label fw-semibold"
                        >
                          Phone Number
                          {!formData.email && (
                            <span className="text-danger">*</span>
                          )}
                        </label>
                        <div className="input-group">
                          <span className="input-group-text border-end-0 bg-light">
                            <i className="bi bi-telephone text-muted"></i>
                          </span>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`form-control border-start-0 bg-light ${
                              errors.phone ? "is-invalid" : ""
                            }`}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        {errors.phone && (
                          <div className="text-danger small mt-1">
                            {errors.phone}
                          </div>
                        )}
                        {errors.contact && (
                          <div className="text-danger small mt-1">
                            {errors.contact}
                          </div>
                        )}
                      </div>

                      {/* Message */}
                      <div className="col-12">
                        <label
                          htmlFor="message"
                          className="form-label fw-semibold"
                        >
                          Your Message <span className="text-danger">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          className={`form-control bg-light ${
                            errors.message ? "is-invalid" : ""
                          }`}
                          placeholder="Tell us about your travel plans, questions, or how we can help you..."
                          required
                        ></textarea>
                        {errors.message && (
                          <div className="text-danger small mt-1">
                            {errors.message}
                          </div>
                        )}
                      </div>

                      {/* Submit Button */}
                      <div className="col-12 pt-3">
                        <button
                          type="submit"
                          className="btn btn-primary btn-lg px-4 py-3 rounded-3 fw-semibold"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              ></span>
                              Sending Message...
                            </>
                          ) : (
                            <>
                              <FaPaperPlane className="me-2" />
                              Send Message
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4">
            {/* Map Section */}
            <div className="col-lg-8">
              <div className="card border-0 rounded-4 shadow-sm h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                    Find Our Office
                  </h5>
                  <div className={`${styles["map-container"]} mb-4`}>
                    <div className="ratio ratio-21x9">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215209057926!2d-73.98731978459378!3d40.74844004331691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Our Office Location"
                      ></iframe>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="text-muted mb-0">
                        {COMPANY_ADDRESS}, {COMPANY_STATE}
                      </p>
                    </div>
                    <a
                      href="https://maps.google.com/?q=Empire+State+Building"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary btn-sm"
                    >
                      <i className="bi bi-map me-2"></i>Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Only Quick Contact */}
            <div className="col-lg-4">
              {/* Quick Contact */}
              <div className="card border-0 rounded-4 shadow-sm sticky-top">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">
                    <i className="bi bi-info-circle me-2 text-primary"></i>
                    Quick Contact
                  </h5>
                  {companyInfo.map((info, idx) => (
                    <div key={idx} className="d-flex mb-3">
                      <div className="bg-primary bg-opacity-10 p-2 rounded text-primary me-3">
                        {info.icon}
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1">{info.label}</h6>
                        <p className="text-muted mb-0">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact and Quick Links Row */}
          <div className="row g-4 mt-4">
            {/* Emergency Contact */}
            <div className="col-lg-6">
              <div className="card border-0 rounded-4 shadow-sm h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">
                    <i className="bi bi-exclamation-triangle text-warning me-2"></i>
                    Emergency Support
                  </h5>
                  <p className="text-muted mb-4">
                    For urgent travel assistance or emergencies during your trip:
                  </p>
                  <div className="d-grid gap-2">
                    <a href="tel:9876543210" className="btn btn-info">
                      <i className="bi bi-telephone-fill me-2"></i>
                      Call Now: 9876543210
                    </a>
                    <a
                      href="https://wa.me/919876543210"
                      className="btn btn-success"
                    >
                      <i className="bi bi-whatsapp me-2"></i>
                      WhatsApp Support
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div className="col-lg-6">
              <div className="card border-0 rounded-4 shadow-sm h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">
                    <i className="bi bi-question-circle text-primary me-2"></i>
                    Quick Help
                  </h5>
                  <div className="list-group list-group-flush">
                    <a
                      href="/faq"
                      className="list-group-item list-group-item-action border-0 px-0 py-2"
                    >
                      <i className="bi bi-arrow-right me-2 text-primary"></i>
                      Frequently Asked Questions
                    </a>
                    <a
                      href="/booking-policy"
                      className="list-group-item list-group-item-action border-0 px-0 py-2"
                    >
                      <i className="bi bi-arrow-right me-2 text-primary"></i>
                      Booking & Cancellation Policy
                    </a>
                    <a
                      href="/travel-guide"
                      className="list-group-item list-group-item-action border-0 px-0 py-2"
                    >
                      <i className="bi bi-arrow-right me-2 text-primary"></i>
                      Travel Guidelines
                    </a>
                    <a
                      href="/packages"
                      className="list-group-item list-group-item-action border-0 px-0 py-2"
                    >
                      <i className="bi bi-arrow-right me-2 text-primary"></i>
                      Browse Packages
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section
        className={`${styles["page-header"]} text-white text-center py-5`}
      >
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h3 className="display-6 fw-bold mb-3">
                Ready to Plan Your Adventure?
              </h3>
              <p className="lead mb-4">
                Don't wait! Our travel experts are standing by to help you
                create the perfect itinerary for your next unforgettable
                journey.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a
                  href="tel:9876543210"
                  className="btn btn-light btn-lg rounded-pill px-4"
                >
                  <i className="bi bi-telephone me-2"></i>Call Now
                </a>
                <a
                  href="/packages"
                  className="btn btn-light btn-lg rounded-pill px-4"
                >
                  <i className="bi bi-compass me-2"></i>View Packages
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
