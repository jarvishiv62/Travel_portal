"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiUser, FiChevronDown } from "react-icons/fi";
import {
  FaPlaneDeparture,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { SITENAME } from "../config";

// Navigation data structure
const navigationData = [
  {
    id: "home",
    name: "Home",
    href: "/",
    type: "link",
  },
  {
    id: "listings",
    name: "Listings",
    href: "/view-listing/all",
    type: "dropdown",
    items: [
      { id: "hotels", name: "Hotels", href: "/view-listing/hotels" },
      { id: "cabs", name: "Cabs", href: "/view-listing/cabs" },
      { id: "packages", name: "Tour Packages", href: "/view-listing/tourpackage" },
    ],
  },
  // {
  //   id: "destinations",
  //   name: "Destinations",
  //   href: "/destinations",
  //   type: "dropdown",
  //   items: [
  //     {
  //       id: "popular",
  //       name: "Popular Destinations",
  //       href: "/destinations/popular",
  //     },
  //     { id: "beach", name: "Beach Getaways", href: "/destinations/beach" },
  //     {
  //       id: "mountain",
  //       name: "Mountain Retreats",
  //       href: "/destinations/mountain",
  //     },
  //     { id: "city", name: "City Tours", href: "/destinations/city" },
  //   ],
  // },
  // {
  //   id: "tours",
  //   name: "Tours",
  //   href: "/tours",
  //   type: "link",
  // },
  {
    id: "about-us",
    name: "About Us",
    href: "/about-us",
    type: "link",
  },
  {
    id: "contact-us",
    name: "Contact Us",
    href: "/contact-us",
    type: "link",
  },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const pathname = usePathname();
  const headerRef = useRef(null);

  // Add shadow when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set body styles to prevent scrollbar jumps
  useEffect(() => {
    // Remove any existing padding from body
    document.body.style.paddingTop = '0';
    document.body.style.marginTop = '0';
    
    // Add a class to the html element to help with styling
    document.documentElement.classList.add('has-fixed-header');
    
    return () => {
      document.documentElement.classList.remove('has-fixed-header');
    };
  }, []);

  const toggleDropdown = (id, event) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (activeDropdown && !e.target.closest(".dropdown")) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [activeDropdown]);

  return (
    <header
      ref={headerRef}
      className={`bg-white position-fixed w-100 start-0 end-0 ${isScrolled ? "shadow-sm" : ""}`}
      style={{
        transition: "all 0.3s ease",
        zIndex: 1030,
        top: 0,
      }}
    >
      {/* Top Bar */}
      <div className="bg-dark text-white py-2">
        <div className="container-fluid px-3 px-lg-4">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-4">
              <span>
                <i className="fas fa-phone-alt me-2"></i> 9876543210
              </span>
              <span>
                <i className="fas fa-envelope me-2"></i> info@travelportal.com
              </span>
            </div>
            <div className="d-flex gap-3">
              <a href="#" className="text-white" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="text-white" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="text-white" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white px-3 px-lg-4 py-1">
        <div className="container-fluid px-0">
          <Link
            href="/"
            className="navbar-brand d-flex align-items-center fw-bold"
          >
            <FaPlaneDeparture className="text-primary me-2" size={32} />
            <span className="h3 mb-0">{SITENAME}</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <div
            className={`collapse navbar-collapse ${
              isMobileMenuOpen ? "show" : ""
            }`}
          >
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              {navigationData.map((navItem) => (
                <li key={navItem.id} className="nav-item position-relative">
                  {navItem.type === "dropdown" ? (
                    <div className="nav-item dropdown" key={navItem.id}>
                      <Link
                        href="#"
                        className={`nav-link px-3 py-3 d-flex align-items-center fs-5 fw-medium ${
                          pathname.startsWith(navItem.href)
                            ? "active fw-semibold"
                            : ""
                        }`}
                        onClick={(e) => toggleDropdown(navItem.id, e)}
                        role="button"
                        aria-expanded={activeDropdown === navItem.id}
                      >
                        {navItem.name}
                        <FiChevronDown
                          className="ms-1 transition-transform"
                          style={{
                            transform:
                              activeDropdown === navItem.id
                                ? "rotate(180deg)"
                                : "none",
                            transition: "transform 0.2s ease-in-out",
                          }}
                          size={18}
                        />
                      </Link>
                      <div
                        className={`dropdown-menu border-0 shadow-sm rounded-0 mt-0 ${
                          activeDropdown === navItem.id ? "show" : ""
                        }`}
                      >
                        {navItem.items.map((item) => (
                          <Link
                            key={item.id}
                            href={item.href}
                            className={`dropdown-item py-2 px-3 fs-6 ${
                              pathname === item.href
                                ? "active bg-light text-primary fw-semibold"
                                : "text-dark"
                            }`}
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setActiveDropdown(null);
                            }}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={navItem.href}
                      className={`nav-link position-relative px-3 py-3 fs-5 ${
                        pathname === navItem.href
                          ? "active fw-semibold"
                          : "fw-medium"
                      }`}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setActiveDropdown(null);
                      }}
                    >
                      {navItem.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center gap-3">
              <button
                className="btn btn-link text-dark p-0 me-2"
                aria-label="Search"
              >
                {/* <FiSearch size={20} /> */}
              </button>

              <div className="d-flex gap-2">
                <Link
                  href="/login"
                  className="btn btn-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FiUser className="me-1" />
                  <span>Login</span>
                </Link>
                <Link
                  href="/register"
                  className="btn btn-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Sign Up</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
