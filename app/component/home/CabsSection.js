"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  FaUserFriends,
  // FaCar,
  // FaSnowflake,
  // FaWifi,
  // FaShieldAlt,
  // FaMapMarkerAlt,
  // FaCrown,
  // FaLuggageCart,
  FaStar,
  // FaUsers,
  // FaClock
} from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const cabs = [
  {
    id: 1,
    type: "Economy",
    model: "Toyota Camry",
    capacity: 4,
    pricePerKm: 12,
    rating: 4.5,
    image: "/assets/image/cab1.jpg",
    description: "Affordable comfort",
  },
  {
    id: 2,
    type: "Premium",
    model: "Toyota Fortuner",
    capacity: 7,
    pricePerKm: 18,
    rating: 4.7,
    image: "/assets/image/cab2.jpg",
    description: "Spacious for groups",
  },
  {
    id: 3,
    type: "Luxury",
    model: "Mercedes S-Class",
    capacity: 4,
    pricePerKm: 35,
    rating: 4.9,
    image: "/assets/image/cab3.jpg",
    description: "Luxury travel",
  },
  {
    id: 4,
    type: "Executive",
    model: "BMW 5 Series",
    capacity: 4,
    pricePerKm: 28,
    rating: 4.8,
    image: "/assets/image/cab4.jpg",
    description: "Business class",
  },
  {
    id: 5,
    type: "Minivan",
    model: "Toyota Hiace",
    capacity: 12,
    pricePerKm: 22,
    rating: 4.6,
    image: "/assets/image/cab5.jpg",
    description: "Group travel",
  },
  {
    id: 6,
    type: "Compact",
    model: "Hyundai i20",
    capacity: 4,
    pricePerKm: 10,
    rating: 4.4,
    image: "/assets/image/cab5.jpg",
    description: "City rides",
  },
];

const CabCard = ({ cab }) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="col-lg-2 col-md-4 col-sm-6 mb-4">
      <motion.div
        ref={ref}
        className={`card h-100 ${isHovered ? "shadow-lg" : "shadow-sm"} p-0 m-0`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className="position-relative"
          style={{ height: "200px", overflow: "hidden" }}
        >
          <Image
            width={200}
            height={200}
            src={cab.image}
            alt={`${cab.model} - ${cab.type}`}
            className="img-fluid w-100 h-100"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div className="position-absolute top-0 end-0 bg-warning text-dark px-2 py-1 m-2 rounded">
            <FaStar className="me-1" />
            {cab.rating}
          </div>
          <div className="position-absolute bottom-0 start-0 bg-primary text-white px-2 py-1 m-2 rounded">
            {cab.type}
          </div>
        </div>
        <div className="card-body">
          <h5 className="card-title">{cab.model}</h5>
          <p className="card-text text-muted small mb-3">{cab.description}</p>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="badge bg-light text-dark">
              <FaUserFriends className="me-1" />
              {cab.capacity} Seats
            </span>
            <span className="fw-bold">₹{cab.pricePerKm}/km</span>
          </div>
          <div className="d-flex flex-wrap"></div>
          <Link href="/view/cab" passHref>
            <motion.button
              className="btn btn-primary w-150"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Book Now
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

const CabsSection = () => {
  const [activeTab, setActiveTab] = useState("all");
  const ref = useRef(null);
  // const isInView = useInView(ref, { once: true, amount: 0.1 });

  const filteredCabs =
    activeTab === "all"
      ? cabs
      : cabs.filter((cab) => cab.type.toLowerCase() === activeTab);

  return (
    <section className="py-5 bg-light px-0" ref={ref}>
      <div className="container-fluid px-0">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Cab Fleet</h2>
          <p className="text-muted">
            Choose from our wide range of vehicles for your comfort
          </p>
        </div>

        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
          <motion.button
            className={`btn ${
              activeTab === "all" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setActiveTab("all")}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 8px 25px rgba(59, 130, 246, 0.2)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            All Vehicles
          </motion.button>
          {[...new Set(cabs.map((cab) => cab.type.toLowerCase()))].map(
            (type) => (
              <motion.button
                key={type}
                className={`btn ${
                  activeTab === type ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setActiveTab(type)}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(59, 130, 246, 0.2)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </motion.button>
            )
          )}
        </div>

        <div className="row">
          {filteredCabs.map((cab) => (
            <CabCard key={cab.id} cab={cab} />
          ))}
        </div>

        <div className="text-center mt-5">
          <Link href="/view-listing/cabs" passHref>
            <motion.button
              className="btn btn-primary px-5 py-3"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 8px 25px rgba(59, 130, 246, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              View All Cabs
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

export default CabsSection;
