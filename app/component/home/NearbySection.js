"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./nearbystyles.module.css";

const NearbySection = () => {
  const nearbyPlaces = [
    {
      id: 1,
      name: "Blue Lagoon Resort",
      location: "Goa, India",
      description:
        "A pristine beach destination with crystal clear waters and white sandy beaches. Perfect for a weekend getaway with family and friends.",
      image: "/assets/image/nearby1.jpg",
      distance: "2.5 km",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Mountain View Lodge",
      location: "Manali, Himachal Pradesh",
      description:
        "Breathtaking mountain views with cozy accommodations. Experience the serenity of snow-capped peaks and fresh mountain air.",
      image: "/assets/image/nearby2.jpg",
      distance: "15 km",
      rating: 4.6,
    },
    {
      id: 3,
      name: "Heritage Palace",
      location: "Udaipur, Rajasthan",
      description:
        "Step into royal history with magnificent architecture and luxury amenities. A perfect blend of heritage and modern comfort.",
      image: "/assets/image/nearby3.jpg",
      distance: "8.3 km",
      rating: 4.9,
    },
    {
      id: 4,
      name: "Backwater Paradise",
      location: "Alleppey, Kerala",
      description:
        "Experience the tranquil backwaters on traditional houseboats. Enjoy local cuisine and witness stunning sunsets over the water.",
      image: "/assets/image/nearby4.jpg",
      distance: "12 km",
      rating: 4.7,
    },
  ];

  return (
    <section className={styles.nearbySection}>
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Nearby Places</h2>
              <p className={styles.sectionSubtitle}>
                Discover beautiful destinations close to you. Perfect for quick
                escapes and weekend adventures.
              </p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {nearbyPlaces.map((place) => (
            <div key={place.id} className="col-lg-3 col-md-6 col-sm-6">
              <div className={styles.placeCard}>
                <div className={styles.cardImageContainer}>
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    className={styles.cardImage}
                  />

                  {/* Distance Badge */}
                  <div className={styles.distanceBadge}>
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{place.distance}</span>
                  </div>

                  {/* Rating Badge */}
                  <div className={styles.ratingBadge}>
                    <i className="fas fa-star"></i>
                    <span>{place.rating}</span>
                  </div>

                  {/* Overlay Content */}
                  <div className={styles.cardOverlay}>
                    <div className={styles.overlayContent}>
                      <h4 className={styles.placeName}>{place.name}</h4>
                      <p className={styles.placeLocation}>
                        <i className="fas fa-location-dot"></i>
                        {place.location}
                      </p>
                      <p className={styles.placeDescription}>
                        {place.description}
                      </p>
                      <button className={styles.viewDetailsBtn}>
                        <i className="fas fa-eye"></i>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-5">
        <Link href="/view-listing/nearby" passHref>
          <motion.button
            className="btn btn-outline-light px-5 py-3"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 8px 25px rgba(255, 255, 255, 0.2)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            View All Nearby Listings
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
    </section>
  );
};

export default NearbySection;
