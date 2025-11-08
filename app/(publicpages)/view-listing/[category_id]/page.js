"use client";
import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import { FaMapMarkerAlt, FaStar, FaArrowRight } from "react-icons/fa";
import Image from "next/image";

export default function CategoryListingPage() {
  const params = useParams();
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    priceRange: "",
    rating: "",
    location: "",
    sortBy: "popular",
  });

  const categoryData = useMemo(() => ({
    hotels: {
      name: "Hotels & Resorts",
      description: "Discover amazing hotels and resorts for your perfect stay",
      icon: "🏨",
    },
    cabs: {
      name: "Taxi & Cab Services",
      description: "Book reliable transportation for your travel needs",
      icon: "🚗",
    },
    flights: {
      name: "Flight Bookings",
      description: "Find the best flights at competitive prices",
      icon: "✈️",
    },
    tours: {
      name: "Tours & Packages",
      description: "Explore curated tour packages and experiences",
      icon: "🗺️",
    },
  }), []);

  // useEffect(() => {
  //   const fetchListings = async () => {
  //     setLoading(true);
  //     try {
  //       // Replace with your actual API endpoint
  //       const response = await fetch(`/api/listings?category=${params.category_id}`);
  //       if (!response.ok) {
  //         throw new Error('Failed to fetch listings');
  //       }
  //       const data = await response.json();
  //       setListings(data);
  //       setFilteredListings(data);
  //     } catch (error) {
  //       console.error('Error fetching listings:', error);
  //       // Optionally set an error state here to show to the user
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const mockListings = Array.from({ length: 12 }, (_, i) => ({
          id: `listing-${i + 1}`,
          title: `Amazing ${
            categoryData[params.category_id]?.name || "Service"
          } ${i + 1}`,
          description: `Experience the best ${
            categoryData[params.category_id]?.name.toLowerCase() || "service"
          } with excellent amenities and service.`,
          price: Math.floor(Math.random() * 5000) + 1000,
          rating: (Math.random() * 2 + 3).toFixed(1),
          location: ["Mumbai", "Delhi", "Bangalore", "Goa", "Jaipur"][
            Math.floor(Math.random() * 5)
          ],
          image: `https://picsum.photos/400/300?random=${i}`,
          category: params.category_id,
          // featured: Math.random() > 0.7,
          // discount:
          // Math.random() > 0.6 ? Math.floor(Math.random() * 30) + 10 : null,
        }));
        setListings(mockListings);
        setFilteredListings(mockListings);
        setLoading(false);
      }, 1000);
    };

    fetchListings();
  }, [params.category_id, categoryData]);

  useEffect(() => {
    let filtered = [...listings];

    // Apply filters
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split("-").map(Number);
      filtered = filtered.filter(
        (listing) => listing.price >= min && (max ? listing.price <= max : true)
      );
    }

    if (filters.rating) {
      filtered = filtered.filter(
        (listing) => parseFloat(listing.rating) >= parseFloat(filters.rating)
      );
    }

    if (filters.location) {
      filtered = filtered.filter((listing) =>
        listing.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      default:
      // Keep original order for 'popular'
    }

    setFilteredListings(filtered);
  }, [filters, listings]);

  const currentCategory = categoryData[params.category_id] || {
    name: "Services",
    description: "Explore our services",
    icon: "🏷️",
  };

  return (
    <div className={styles.pageContainer}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className="container pt-5">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroIcon}>
                <span>{currentCategory.icon}</span>
              </span>
              {currentCategory.name}
            </h1>
            <p className={styles.heroDescription}>
              {currentCategory.description}
            </p>
            <div className={styles.badgeContainer}>
              <span className={styles.badge}>
                {filteredListings.length}{" "}
                {filteredListings.length === 1 ? "Option" : "Options"} Available
              </span>
              <span className={styles.badge}>
                <FaStar className={styles.badgeIcon} />
                Best Prices Guaranteed
              </span>
              <span className={styles.badge}>
                <FaStar className={styles.badgeIcon} />
                24/7 Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className={styles.filterSection}>
        <div className="container">
          <div className={styles.filterContainer}>
            <div className={styles.filterGroup}>
              <label htmlFor="priceRange">Price:</label>
              <select
                id="priceRange"
                value={filters.priceRange}
                onChange={(e) =>
                  setFilters({ ...filters, priceRange: e.target.value })
                }
              >
                <option value="">Any Price</option>
                <option value="0-1000">Under ₹1,000</option>
                <option value="1000-3000">₹1,000 - ₹3,000</option>
                <option value="3000-5000">₹3,000 - ₹5,000</option>
                <option value="5000-10000">₹5,000 - ₹10,000</option>
                <option value="10000">Over ₹10,000</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label htmlFor="rating">Rating:</label>
              <select
                id="rating"
                value={filters.rating}
                onChange={(e) =>
                  setFilters({ ...filters, rating: e.target.value })
                }
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label htmlFor="location">Location:</label>
              <input
                id="location"
                type="text"
                placeholder="City or area"
                value={filters.location}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
              />
            </div>

            <div className={styles.filterGroup}>
              <label htmlFor="sortBy">Sort By:</label>
              <select
                id="sortBy"
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters({ ...filters, sortBy: e.target.value })
                }
              >
                <option value="popular">Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className={styles.listingsContainer}>
        <div className="container">
          {loading ? (
            <div className={styles.loadingContainer}>
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Finding the best options for you...</p>
            </div>
          ) : filteredListings.length > 0 ? (
            <div className={styles.listingsGrid}>
              {filteredListings.map((listing) => (
                <article
                  key={listing.id}
                  className={`${styles.listingCard} fadeIn`}
                >
                  <div className={styles.cardImageContainer}>
                    <Image
                      width={200}
                      height={200}
                      src={listing.image}
                      alt={listing.title}
                      className={styles.cardImage}
                    />
                    {/* {listing.featured && (
                      <span className={styles.featuredBadge}>
                        Featured
                      </span>
                    )}
                    {listing.discount && (
                      <span className={styles.discountBadge}>
                        -{listing.discount}%
                      </span> */}
                    {/* )} */}
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardHeader}>
                      <h2 className={styles.cardTitle}>{listing.title}</h2>
                      <div className={styles.cardLocation}>
                        <FaMapMarkerAlt className={styles.locationIcon} />
                        {listing.location}
                      </div>
                    </div>

                    <p className={styles.cardDescription}>
                      {listing.description}
                    </p>
                    <div className={styles.cardFeatures}>
                      <span className={styles.featureBadge}>
                        <FaStar className={styles.featureIcon} />
                        {listing.rating}
                      </span>
                      <span className={styles.featureBadge}>
                        <i className="fas fa-wifi"></i> Free WiFi
                      </span>
                    </div>

                    <div className={styles.cardFooter}>
                      <div>
                        <span className={styles.price}>
                          ₹{listing.price.toLocaleString()}
                        </span>
                        <span className={styles.priceSmall}>/night</span>
                        {listing.discount && (
                          <span className={styles.originalPrice}>
                            ₹
                            {Math.round(
                              listing.price / (1 - listing.discount / 100)
                            ).toLocaleString()}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/view/${listing.id}`}
                        className={styles.viewButton}
                      >
                        View Details
                        <FaArrowRight className={styles.buttonIcon} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcon}>
                <i className="fas fa-search"></i>
              </div>
              <h3>No listings found</h3>
              <p className="mb-4">
                Try adjusting your search or filter to find what you're looking
                for.
              </p>
              <button
                className={styles.clearFiltersButton}
                onClick={() =>
                  setFilters({
                    priceRange: "",
                    rating: "",
                    location: "",
                    sortBy: "popular",
                  })
                }
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
