"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./packagesstyle.module.css";

const PackagesSection = () => {
  const hotPackages = [
    {
      id: 1,
      title: "Himalayan Adventure",
      destination: "Leh Ladakh",
      duration: "7 Days / 6 Nights",
      originalPrice: 45000,
      currentPrice: 32000,
      discount: 30,
      highlights: ["Mountain Trekking", "Monastery Visits", "Local Cuisine"],
      image: "/assets/image/package1.jpg",
      isHot: true,
      rating: 4.9,
      reviews: 124,
    },
    {
      id: 2,
      title: "Tropical Paradise",
      destination: "Maldives",
      duration: "5 Days / 4 Nights",
      originalPrice: 85000,
      currentPrice: 68000,
      discount: 20,
      highlights: ["Water Villa", "Snorkeling", "Spa Treatment"],
      image: "/assets/image/package2.jpg",
      isPopular: true,
      rating: 4.8,
      reviews: 89,
    },
    {
      id: 3,
      title: "Royal Rajasthan",
      destination: "Jaipur - Udaipur",
      duration: "6 Days / 5 Nights",
      originalPrice: 38000,
      currentPrice: 28000,
      discount: 25,
      highlights: ["Palace Tours", "Desert Safari", "Cultural Shows"],
      image: "/assets/image/package3.jpg",
      isHot: true,
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 4,
      title: "Coastal Serenity",
      destination: "Goa Beaches",
      duration: "4 Days / 3 Nights",
      originalPrice: 22000,
      currentPrice: 18000,
      discount: 18,
      highlights: ["Beach Activities", "Water Sports", "Sunset Cruise"],
      image: "/assets/image/package4.jpg",
      isPopular: true,
      rating: 4.6,
      reviews: 203,
    },
  ];

  return (
    <section className={styles.packagesSection}>
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Hot Packages</h2>
              <p className={styles.sectionSubtitle}>
                Exclusive travel packages with amazing deals. Book now and save
                on your next adventure.
              </p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {hotPackages.map((pkg) => (
            <div key={pkg.id} className="col-lg-3 col-md-6 col-sm-6">
              <div className={styles.packageCard}>
                <div className={styles.cardImageContainer}>
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className={styles.cardImage}
                  />

                  {/* Special Indicators */}
                  {pkg.isHot && (
                    <div className={styles.hotBadge}>
                      <i className="fas fa-fire"></i>
                      <span>HOT</span>
                    </div>
                  )}

                  {pkg.isPopular && !pkg.isHot && (
                    <div className={styles.popularBadge}>
                      <i className="fas fa-crown"></i>
                      <span>POPULAR</span>
                    </div>
                  )}

                  {/* Discount Badge */}
                  <div className={styles.discountBadge}>
                    {pkg.discount}% OFF
                  </div>

                  {/* Overlay Content */}
                  <div className={styles.cardOverlay}>
                    <div className={styles.overlayContent}>
                      <div className={styles.packageHeader}>
                        <h4 className={styles.packageTitle}>{pkg.title}</h4>
                        <p className={styles.packageDestination}>
                          <i className="fas fa-location-dot"></i>
                          {pkg.destination}
                        </p>
                        <p className={styles.packageDuration}>
                          <i className="fas fa-clock"></i>
                          {pkg.duration}
                        </p>
                      </div>

                      <div className={styles.packageHighlights}>
                        {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                          <span key={idx} className={styles.highlight}>
                            {highlight}
                          </span>
                        ))}
                      </div>

                      <div className={styles.packageRating}>
                        <div className={styles.stars}>
                          <i className="fas fa-star"></i>
                          <span>{pkg.rating}</span>
                        </div>
                        <span className={styles.reviews}>
                          ({pkg.reviews} reviews)
                        </span>
                      </div>

                      <div className={styles.priceSection}>
                        <div className={styles.priceContainer}>
                          <span className={styles.originalPrice}>
                            ₹{pkg.originalPrice.toLocaleString()}
                          </span>
                          <span className={styles.currentPrice}>
                            ₹{pkg.currentPrice.toLocaleString()}
                          </span>
                        </div>
                        <button className={styles.bookNowBtn}>
                          <Link href="/view/tourpackage" passHref>
                            <i className="fas fa-calendar-check"></i>
                            Book Now
                          </Link>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link href="/view-listing/packages" passHref>
            <motion.button
              className="btn btn-primary px-5 py-3"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 8px 25px rgba(59, 130, 246, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              View All Packages
              <motion.span
                className="ms-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
