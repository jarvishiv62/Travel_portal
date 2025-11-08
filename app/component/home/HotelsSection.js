"use client";
import { useRef } from "react";
import { useState } from "react";
import Image from "next/image";
import {
  FaStar,
  FaMapMarkerAlt,
  FaWifi,
  FaSwimmingPool,
  FaParking,
  FaUtensils,
  FaUmbrellaBeach,
  FaSpa,
  FaSkiing,
  FaDumbbell,
  FaConciergeBell,
  FaHeart,
  FaShare,
  FaCamera,
} from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
// import { StaggerContainer, FadeIn, SlideUp } from "../animations/ScrollReveal";
import styles from "./hotelstyles.module.css";

const hotels = [
  {
    id: 1,
    name: "The Grand Majestic",
    location: "New York, USA",
    price: 299,
    rating: 4.8,
    image: "/assets/image/hotel1.jpg",
    amenities: ["WiFi", "Pool", "Parking"],
    featured: true,
  },
  {
    id: 2,
    name: "Azure Sands Resort",
    location: "Maldives",
    price: 499,
    rating: 4.9,
    image: "/assets/image/hotel2.jpg",
    amenities: ["Beach", "Spa", "WiFi"],
    featured: false,
  },
  {
    id: 3,
    name: "Alpine Grandeur",
    location: "Swiss Alps",
    price: 399,
    rating: 4.7,
    image: "/assets/image/hotel3.jpg",
    amenities: ["Ski", "Spa", "Dining"],
    featured: true,
  },
  {
    id: 4,
    name: "Sakura Heights",
    location: "Tokyo, Japan",
    price: 349,
    rating: 4.6,
    image: "/assets/image/hotel4.jpg",
    amenities: ["Gym", "WiFi", "Concierge"],
    featured: false,
  },
];

const HotelCard = ({ hotel, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.1 });

  const getAmenityIcon = (amenity) => {
    const iconMap = {
      WiFi: <FaWifi />,
      Pool: <FaSwimmingPool />,
      Parking: <FaParking />,
      Restaurant: <FaUtensils />,
      Beach: <FaUmbrellaBeach />,
      Spa: <FaSpa />,
      Ski: <FaSkiing />,
      Gym: <FaDumbbell />,
      Concierge: <FaConciergeBell />,
    };
    return iconMap[amenity] || <FaWifi />;
  };

  return (
    <motion.div
      className={`${styles.hotelCard} ${hotel.featured ? styles.featured : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{
        y: -5,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : 20,
      }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: "easeOut",
      }}
    >
      <div className={styles.hotelImage}>
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 16vw"
          className={styles.image}
          priority={index < 3}
          style={{
            objectFit: "cover",
            objectPosition: "center",
            transition: "transform 0.3s ease",
          }}
        />

        {/* Gradient Overlay */}
        <div className={styles.imageOverlay} />

        {/* Interactive Buttons */}
        <div className={styles.imageActions}>
          <motion.button
            className={`${styles.actionBtn} ${isLiked ? styles.liked : ""}`}
            onClick={() => setIsLiked(!isLiked)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaHeart />
          </motion.button>
          <motion.button
            className={styles.actionBtn}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaShare />
          </motion.button>
        </div>

        {/* Price Badge */}
        <div className={styles.priceTag}>
          <span className={styles.currency}>$</span>
          <span className={styles.amount}>{hotel.price}</span>
          <span className={styles.period}>/night</span>
        </div>

        {/* Rating Badge */}
        <div className={styles.ratingBadge}>
          <FaStar className={styles.starIcon} />
          <span>{hotel.rating}</span>
        </div>

        {/* Featured Badge */}
        {hotel.featured && (
          <div className={styles.featuredBadge}>
            <FaCamera />
            <span>Featured</span>
          </div>
        )}
      </div>

      <div className={styles.hotelInfo}>
        <div className={styles.hotelHeader}>
          <h3 className={styles.hotelName}>{hotel.name}</h3>
          <div className={styles.location}>
            <FaMapMarkerAlt className={styles.locationIcon} />
            <span>{hotel.location}</span>
          </div>
        </div>

        <div className={styles.priceRating}>
          <div className={styles.rating}>
            <FaStar className={styles.starIcon} />
            <span>{hotel.rating}</span>
          </div>
          <div className={styles.price}>
            <span className={styles.amount}>${hotel.price}</span>
            <span className={styles.night}>/night</span>
          </div>
        </div>

        <div className={styles.amenities}>
          {hotel.amenities.slice(0, 4).map((amenity, idx) => (
            <motion.span
              key={idx}
              className={styles.amenity}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {getAmenityIcon(amenity)}
              <span>{amenity}</span>
            </motion.span>
          ))}
        </div>

          <motion.button
            className={styles.bookBtn}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(99, 102, 241, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
                  <Link href="/view/hotel" passHref>
            <span className="text-white">Book Now</span>
            <div className={styles.btnGlow}></div>
          </Link>
          </motion.button>
      </div>

      {/* Hover Effect Particles */}
      {isHovered && (
        <div className={styles.particles}>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={styles.particle}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

const HotelsSection = () => {
  const sectionRef = useRef(null);
  // const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section className={styles.hotelsSection} ref={sectionRef}>
      <div className={styles.sectionHeader}>
        <div className={styles.titleWrapper}>
          <h2 className={styles.sectionTitle}>
            Premium Accommodations
          </h2>
          <div className={styles.titleUnderline} />
        </div>
        <p className={styles.sectionSubtitle}>
          Curated selection of exceptional hotels and resorts worldwide
        </p>
      </div>

      <div className={styles.hotelsGrid}>
        {hotels.map((hotel, index) => (
          <HotelCard key={hotel.id} hotel={hotel} index={index} />
        ))}
      </div>
      <div className={styles.viewAllContainer}>
        <Link href="/view-listing/hotels" passHref>
          <motion.button
            className={styles.viewAllBtn}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 15px 35px rgba(99, 102, 241, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span>View All Hotels</span>
            <motion.span
              className={styles.arrow}
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
            <div className={styles.btnRipple}></div>
          </motion.button>
        </Link>
      </div>
    </section>
  );
};

export default HotelsSection;
