"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SlideUp } from "../animations/ScrollReveal";
import SearchBar from "../search/SearchBar";
// import Link from "next/link";
import styles from "./HeroSection.module.css";

const slides = [
  {
    id: 1,
    title: "Discover Amazing Places",
    subtitle: "Find and book your perfect trip with expert advice",
    image: "/assets/image/herobg1.jpg",
    alt: "Beautiful travel destination with mountains and a lake",
  },
  {
    id: 2,
    title: "Your Dream Vacation Awaits",
    subtitle: "Experience the world like never before",
    image: "/assets/image/herobg2.jpg",
    alt: "Luxury resort by the beach",
  },
  {
    id: 3,
    title: "Adventure is Calling",
    subtitle: "Create memories that last a lifetime",
    image: "/assets/image/herobg3.jpg",
    alt: "Couple hiking in the mountains",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Background Slideshow */}
      <div className={styles.slideshow}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className={styles.slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src={slides[currentSlide].image}
              alt={slides[currentSlide].alt}
              fill
              sizes="100vw"
              className={styles.slideImage}
              priority={currentSlide === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={nextSlide}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.textContent}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <SlideUp as="h1" className={styles.title}>
                {slides[currentSlide].title}
              </SlideUp>
              <SlideUp as="p" delay={0.2} className={styles.subtitle}>
                {slides[currentSlide].subtitle}
              </SlideUp>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Search Bar */}
        <SlideUp delay={0.4}>
          <div className={styles.searchContainer}>
            <SearchBar
              variant="hero"
              onSearch={(params) => console.log("Search params:", params)}
            />
          </div>
        </SlideUp>
      </div>

      {/* Navigation Dots */}
      <div className={styles.dotsContainer}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              currentSlide === index ? styles.activeDot : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
