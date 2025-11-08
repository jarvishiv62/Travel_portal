"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import HotelCategory from "./components/HotelCategory";
import CabCategory from "./components/CabCategory";
import OtherCategory from "./components/OtherCategory";
import TourpackageCategory from "./components/TourpackageCategory";
import ImageGallery from "./components/shared/ImageGallery";
import BookingSidebar from "./components/shared/BookingSidebar";
import LoadingSkeleton from "./components/shared/LoadingSkeleton";
import ReviewSection from "./components/shared/ReviewSection";

export default function ListingDetailPage() {
  const params = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    const fetchListing = async () => {
      setLoading(true);
      const category = params.listing_id.split("-")[0];

      // Simulate API call - simplified mock data
      setTimeout(() => {
        const mockListing = {
          id: params.listing_id,
          category: category,
          // Basic data that all categories need
          images: getDefaultImages(category),
          address: getDefaultAddress(category),
        };

        setListing(mockListing);
        setLoading(false);
      }, 1000);
    };

    fetchListing();
  }, [params.listing_id]);

  const getDefaultImages = (category) => {
    const imageMap = {
      hotels: [
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      ],
      cab: [
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      ],
      tourpackage: [
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      ],
    };
    return imageMap[category] || imageMap.hotels;
  };

  const getDefaultAddress = (category) => {
    const addressMap = {
      hotels: "Calangute Beach, Goa, India",
      cab: "Mumbai Airport, Mumbai, India",
      tourpackage: "Goa Tour Circuit, India",
    };
    return addressMap[category] || "India";
  };

  const renderCategoryComponent = () => {
    if (!listing) return null;

    const componentProps = {
      listing,
      onBookingUpdate: setBookingData,
    };

    switch (listing.category) {
      case "hotels":
        return <HotelCategory {...componentProps} />;
      case "cab":
        return <CabCategory {...componentProps} />;
      case "tourpackage":
        return <TourpackageCategory {...componentProps} />;
      default:
        return <OtherCategory {...componentProps} />;
    }
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (!listing) {
    return (
      <div className={styles.pageContainer}>
        <div className="container py-5 text-center">
          <h2>Listing Not Found</h2>
          <p className="text-muted">
            The listing you're looking for doesn't exist.
          </p>
          <Link href="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <div className="container py-5 mt-5">
        <div className="row g-4">
          {/* Main Content */}
          <div className="col-lg-8">
            {/* Image Gallery */}
            <ImageGallery images={listing.images} title={listing.title} />

            {/* Category Specific Component */}
            <div className={styles.section}>{renderCategoryComponent()}</div>

            {/* Reviews Section */}
            <ReviewSection listingId={listing.id} />
          </div>

          {/* Sidebar - Booking Form */}
          <div className="col-lg-4">
            <BookingSidebar listing={listing} bookingData={bookingData} />
          </div>
        </div>
      </div>
    </div>
  );
}
