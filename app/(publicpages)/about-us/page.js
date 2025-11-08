"use client";
import React from "react";
import {
  FaUsers,
  FaGlobe,
  FaAward,
  FaHandsHelping,
  FaHeart,
  FaShieldAlt,
} from "react-icons/fa";
import Image from "next/image";
import styles from "../public.module.css";

const AboutUs = () => {
  const stats = [
    {
      id: 1,
      name: "Happy Customers",
      value: "50,000+",
      icon: <FaUsers size={32} className="text-primary" />,
      description: "Satisfied travelers worldwide",
    },
    {
      id: 2,
      name: "Destinations",
      value: "120+",
      icon: <FaGlobe size={32} className="text-primary" />,
      description: "Countries and cities covered",
    },
    {
      id: 3,
      name: "Years Experience",
      value: "15+",
      icon: <FaAward size={32} className="text-primary" />,
      description: "Years of trusted service",
    },
    {
      id: 4,
      name: "Team Members",
      value: "200+",
      icon: <FaHandsHelping size={32} className="text-primary" />,
      description: "Dedicated travel experts",
    },
  ];

  const values = [
    {
      name: "Our Mission",
      description:
        "To provide exceptional travel experiences through personalized service, attention to detail, and a deep understanding of our customers' needs and dreams.",
      icon: <FaHeart size={40} className="text-primary mb-3" />,
    },
    {
      name: "Our Vision",
      description:
        "To be the most trusted and innovative travel company, inspiring people to explore the world with confidence, safety, and unforgettable memories.",
      icon: <FaGlobe size={40} className="text-primary mb-3" />,
    },
    {
      name: "Our Values",
      description:
        "We are committed to integrity, excellence, sustainability, and creating authentic travel experiences that respect local communities and environments.",
      icon: <FaShieldAlt size={40} className="text-primary mb-3" />,
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "/assets/image/cab1.jpg",
      bio: "15+ years in travel industry",
    },
    {
      name: "Michael Chen",
      role: "Travel Director",
      image: "/assets/image/cab2.jpg",
      bio: "Expert in Asian destinations",
    },
    {
      name: "Emily Rodriguez",
      role: "Operations Manager",
      image: "/assets/image/cab3.jpg",
      bio: "Streamlining travel experiences",
    },
    {
      name: "David Thompson",
      role: "Customer Experience",
      image: "/assets/image/cab4.jpg",
      bio: "Ensuring customer satisfaction",
    },
  ];

  const testimonials = [
    {
      name: "Jennifer Adams",
      location: "New York, USA",
      text: "Our European tour was absolutely perfect! Every detail was handled professionally.",
      rating: 5,
    },
    {
      name: "Raj Patel",
      location: "Mumbai, India",
      text: "Best travel agency I've worked with. They made our honeymoon truly magical.",
      rating: 5,
    },
    {
      name: "Lisa Wang",
      location: "Sydney, Australia",
      text: "Excellent customer service and amazing destinations. Highly recommended!",
      rating: 5,
    },
  ];

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className={`${styles["hero-section"]} text-white text-center`}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-4 fade-in-up">
                About Our Journey
              </h1>
              <p className="lead mb-4">
                We are passionate travel experts dedicated to creating
                extraordinary experiences and lifelong memories for adventurers
                around the globe.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <div className="badge bg-secondary bg-opacity-5 py-2 px-3 rounded-pill">
                  <i className="bi bi-award me-2"></i>Award Winning
                </div>
                <div className="badge bg-secondary bg-opacity-5 py-2 px-3 rounded-pill">
                  <i className="bi bi-shield-check me-2"></i>Trusted & Safe
                </div>
                <div className="badge bg-secondary bg-opacity-5 py-2 px-3 rounded-pill">
                  <i className="bi bi-globe me-2"></i>Global Reach
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`${styles["section-padding"]} bg-secondary bg-opacity-10`}>
        <div className="container">
          <div className="row g-4">
            {stats.map((stat) => (
              <div key={stat.id} className="col-6 col-lg-3">
                <div
                  className={`card ${styles["stats-card"]} text-center h-100 p-4 rounded-4`}
                >
                  <div className="mb-3">{stat.icon}</div>
                  <h3 className="fw-bold text-primary">{stat.value}</h3>
                  <h6 className="fw-semibold mb-2">{stat.name}</h6>
                  <p className="text-muted small mb-0">{stat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className={styles["section-padding"]}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="position-relative">
                <Image
                  src="/assets/image/herobg3.jpg"
                  alt="Our team working together"
                  width={600}
                  height={400}
                  className="img-fluid rounded-4 shadow-lg"
                />
                <div className="position-absolute top-0 start-0 bg-primary text-white p-3 rounded-4 m-3">
                  <h4 className="mb-0">2010</h4>
                  <small>Founded</small>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                  Our Story
                </span>
              </div>
              <h2 className="display-6 fw-bold mb-4">
                From Small Dreams to{" "}
                <span className={styles["text-gradient"]}>
                  Global Adventures
                </span>
              </h2>
              <p className="text-muted mb-4">
                Founded in 2010 by travel enthusiasts Sarah and Michael, our
                company began with a simple mission: to make authentic travel
                experiences accessible to everyone. What started as a small team
                organizing local tours has evolved into a trusted global travel
                platform.
              </p>
              <p className="text-muted mb-4">
                Over the years, we've helped thousands of travelers discover
                hidden gems, create lifelong memories, and build connections
                across cultures. Our commitment to sustainable tourism and
                authentic experiences remains at the heart of everything we do.
              </p>
              <div className="d-flex gap-4">
                <div>
                  <h4 className="text-primary fw-bold">50K+</h4>
                  <small className="text-muted">Trips Organized</small>
                </div>
                <div>
                  <h4 className="text-primary fw-bold">99%</h4>
                  <small className="text-muted">Customer Satisfaction</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-secondary bg-opacity-10 py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-3">
              Our Foundation
            </span>
            <h2 className="display-6 fw-bold mb-3">What Drives Us Forward</h2>
            <div className={styles["section-divider"]}></div>
          </div>
          <div className="row g-4">
            {values.map((value, idx) => (
              <div key={idx} className="col-md-4">
                <div className="card border-0 h-100 p-4 rounded-4 shadow-sm text-center">
                  {value.icon}
                  <h5 className="fw-bold mb-3">{value.name}</h5>
                  <p className="text-muted mb-0">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles["section-padding"]}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-3">
              Our Team
            </span>
            <h2 className="display-6 fw-bold mb-3">Meet the Travel Experts</h2>
            <div className={styles["section-divider"]}></div>
            <p className="text-muted col-lg-6 mx-auto">
              Our diverse team of travel professionals brings decades of
              combined experience and passion for creating unforgettable
              journeys.
            </p>
          </div>
          <div className="row g-4">
            {team.map((person) => (
              <div key={person.name} className="col-6 col-lg-3">
                <div
                  className={`card ${styles["team-card"]} border-0 text-center p-4 rounded-4`}
                >
                  <div className={`${styles["team-avatar"]} mx-auto mb-3`}>
                    <Image
                      src={person.image}
                      alt={person.name}
                      width={150}
                      height={150}
                      className="w-100 h-100 object-fit-cover"
                    />
                  </div>
                  <h5 className="fw-bold mb-1">{person.name}</h5>
                  <p className="text-primary fw-semibold mb-2">{person.role}</p>
                  <p className="text-muted small mb-0">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-secondary bg-opacity-10 py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-3">
              Testimonials
            </span>
            <h2 className="display-6 fw-bold mb-3">What Our Travelers Say</h2>
            <div className={styles["section-divider"]}></div>
          </div>
          <div className="row g-4">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="col-md-4">
                <div className="card border-0 p-4 rounded-4 shadow-sm h-100">
                  <div className="mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill text-warning"></i>
                    ))}
                  </div>
                  <p className="text-muted mb-4">"{testimonial.text}"</p>
                  <div className="mt-auto">
                    <h6 className="fw-bold mb-1">{testimonial.name}</h6>
                    <small className="text-muted">{testimonial.location}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`${styles["page-header"]} text-info text-center py-5`}
      >
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="display-6 fw-bold mb-3">
                Ready to Start Your Journey?
              </h2>
              <p className="lead mb-4">
                Join thousands of satisfied travelers and let us help you create
                your next unforgettable adventure.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a
                  href="/contact"
                  className="btn btn-light btn-lg rounded-pill px-4"
                >
                  <i className="bi bi-chat-dots me-2"></i>Get in Touch
                </a>
                <a
                  href="/packages"
                  className="btn btn-light btn-lg rounded-pill px-4"
                >
                  <i className="bi bi-compass me-2"></i>Explore Packages
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
