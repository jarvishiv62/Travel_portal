'use client';
import { useState } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ReviewsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const reviews = [
    {
      id: 1,
      name: 'John Doe',
      rating: 5,
      comment: 'Amazing experience! The booking process was smooth and the hotel was exactly as described. Will definitely use this service again!',
      date: '2 weeks ago',
      location: 'New York, USA'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      rating: 4,
      comment: 'Great service overall. The cab arrived on time and the driver was very professional. Would recommend!',
      date: '1 month ago',
      location: 'London, UK'
    },
    {
      id: 3,
      name: 'Michael Chen',
      rating: 5,
      comment: 'Excellent customer support and great deals on hotels. Found a luxury resort at a very reasonable price.',
      date: '3 weeks ago',
      location: 'Tokyo, Japan'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      rating: 5,
      comment: 'The travel guides were knowledgeable and the entire trip was well-organized. Highly recommended!',
      date: '2 months ago',
      location: 'Sydney, Australia'
    },
    {
      id: 5,
      name: 'David Kim',
      rating: 4,
      comment: 'Good selection of services. The booking was easy and the confirmation was instant. Will book again!',
      date: '3 months ago',
      location: 'Seoul, South Korea'
    }
  ];

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-advance reviews
  // useEffect(() => {
  //   const timer = setInterval(nextReview, 8000);
  //   return () => clearInterval(timer);
  // }, []);

  // Get current review and next two for smooth transitions
  const visibleReviews = [];
  for (let i = 0; i < 3; i++) {
    const index = (activeIndex + i) % reviews.length;
    visibleReviews.push(reviews[index]);
  }

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FaStar 
        key={i} 
        className={`${i < rating ? 'text-warning' : 'text-muted'}`} 
      />
    ));
  };

  return (
    <section id="reviews" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">What Our Customers Say</h2>
          <p className="lead text-muted">Hear from travelers who have experienced our services</p>
        </div>

        <div className="position-relative">
          <div className="row g-4">
            {visibleReviews.map((review, idx) => (
              <div 
                key={review.id} 
                className={`col-md-4 ${idx === 1 ? 'active-review' : 'opacity-75 scale-95'}`}
                style={{
                  transition: 'all 0.3s ease',
                  transform: idx === 1 ? 'scale(1.05)' : 'scale(0.95)'
                }}
              >
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="d-flex">
                        {renderStars(review.rating)}
                      </div>
                      <FaQuoteLeft className="text-muted" size={24} />
                    </div>
                    <p className="mb-4">"{review.comment}"</p>
                    <div className="d-flex align-items-center">
                      <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center text-white" 
                           style={{ width: '50px', height: '50px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        {review.name.charAt(0)}
                      </div>
                      <div className="ms-3">
                        <h6 className="mb-0 fw-bold">{review.name}</h6>
                        <small className="text-muted">{review.location} • {review.date}</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            className="position-absolute top-50 start-0 translate-middle-y btn btn-light rounded-circle p-2 shadow-sm"
            onClick={prevReview}
            aria-label="Previous review"
            style={{ zIndex: 10 }}
          >
            <FaChevronLeft />
          </button>
          
          <button 
            className="position-absolute top-50 end-0 translate-middle-y btn btn-light rounded-circle p-2 shadow-sm"
            onClick={nextReview}
            aria-label="Next review"
            style={{ zIndex: 10 }}
          >
            <FaChevronRight />
          </button>
        </div>

        <div className="d-flex justify-content-center mt-4">
          <div className="d-flex gap-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`btn btn-sm rounded-circle p-2 ${index === activeIndex % reviews.length ? 'bg-primary' : 'bg-light'}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
