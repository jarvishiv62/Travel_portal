"use client";

import { useState } from "react";
import {
  FiSearch,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiBriefcase,
  FiHome,
} from "react-icons/fi";
import styles from './SearchBar.module.css';

const SearchBar = ({ variant = "default", onSearch, className = "" }) => {
  const [activeTab, setActiveTab] = useState("flights");
  const [searchParams, setSearchParams] = useState({
    from: "",
    destination: "",
    checkIn: "",
    checkOut: "",
    travelers: "2",
    type: "roundtrip",
    departureDate: "",
    returnDate: "",
    duration: "7",
    guests: "2",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchParams);
    console.log("Search submitted:", searchParams);
  };

  const travelerOptions = ["1", "2", "3", "4", "5+"].map((n) => ({
    value: n,
    label: `${n} Traveler${n !== "1" ? "s" : ""}`,
  }));

  // Combine base class with variant and any additional classes
  const searchBarClasses = [
    styles.searchBar,
    variant === 'hero' ? styles.hero : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={searchBarClasses}>
      {variant === 'hero' && <div className={styles.heroOverlay}></div>}
      
      {/* Tabs */}
      <ul className={styles.navTabs}>
        <li className={styles.navItem}>
          <button
            type="button"
            className={`${styles.navLink} ${activeTab === "flights" ? styles.active : ""}`}
            onClick={() => setActiveTab("flights")}
          >
            <FiBriefcase className={styles.tabIcon} /> Flights
          </button>
        </li>
        <li className={styles.navItem}>
          <button
            type="button"
            className={`${styles.navLink} ${activeTab === "hotels" ? styles.active : ""}`}
            onClick={() => setActiveTab("hotels")}
          >
            <FiHome className={styles.tabIcon} /> Hotels
          </button>
        </li>
        <li className={styles.navItem}>
          <button
            type="button"
            className={`${styles.navLink} ${activeTab === "packages" ? styles.active : ""}`}
            onClick={() => setActiveTab("packages")}
          >
            <FiBriefcase className={styles.tabIcon} /> Packages
          </button>
        </li>
      </ul>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className={styles.searchForm}>
        <div className="row g-3">
          {activeTab === "flights" && (
            <>
              <div className="col-md-3">
                <label className={styles.formLabel}>From</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiMapPin />
                  </span>
                  <input
                    type="text"
                    name="from"
                    className={`${styles.formControl} ${styles.formInput}`}
                    placeholder="City or Airport"
                    value={searchParams.from}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <label className={styles.formLabel}>To</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiMapPin />
                  </span>
                  <input
                    type="text"
                    name="destination"
                    className={`${styles.formControl} ${styles.formInput}`}
                    placeholder="Destination"
                    value={searchParams.destination}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="col-md-2">
                <label className={styles.formLabel}>Departure</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiCalendar />
                  </span>
                  <input
                    type="date"
                    name="departureDate"
                    className={`${styles.formControl} ${styles.formInput}`}
                    value={searchParams.departureDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="col-md-2">
                <label className={styles.formLabel}>Return</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiCalendar />
                  </span>
                  <input
                    type="date"
                    name="returnDate"
                    className={`${styles.formControl} ${styles.formInput}`}
                    value={searchParams.returnDate}
                    onChange={handleInputChange}
                    disabled={searchParams.type !== "roundtrip"}
                  />
                </div>
              </div>
              <div className="col-md-2">
                <label className={styles.formLabel}>Travelers</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiUsers />
                  </span>
                  <select
                    name="travelers"
                    className={`${styles.formControl} ${styles.formSelect}`}
                    value={searchParams.travelers}
                    onChange={handleInputChange}
                  >
                  {travelerOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                </div>
              </div>
              <div className="col-12 mt-2">
                <div className="d-flex flex-wrap align-items-center">
                  <span className={`${styles.formLabel} me-3 mb-0`}>Trip Type:</span>
                  <div className="d-flex flex-wrap gap-3">
                    {["roundtrip", "oneway", "multicity"].map((type) => (
                      <div className={styles.formCheck} key={type}>
                        <input
                          type="radio"
                          id={`trip-type-${type}`}
                          name="type"
                          value={type}
                          checked={searchParams.type === type}
                          onChange={handleInputChange}
                          className={styles.formCheckInput}
                        />
                        <label htmlFor={`trip-type-${type}`} className={styles.formCheckLabel}>
                          {type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "hotels" && (
            <>
              <div className="col-md-4">
                <label className={styles.formLabel}>Destination</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiMapPin />
                  </span>
                  <input
                    type="text"
                    name="destination"
                    className={`${styles.formControl} ${styles.formInput}`}
                    placeholder="City, hotel, or place"
                    value={searchParams.destination}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="col-md-3">
                <label className={styles.formLabel}>Check-in</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiCalendar />
                  </span>
                <input
                  type="date"
                  name="checkIn"
                  className={`${styles.formControl} ${styles.formInput} ${styles.formDate}`}
                  value={searchParams.checkIn}
                  onChange={handleInputChange}
                  required
                />
                </div>
              </div>
              <div className="col-md-3">
                <label className={styles.formLabel}>Check-out</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiCalendar />
                  </span>
                  <input
                    type="date"
                    name="checkOut"
                    className={`${styles.formControl} ${styles.formInput} ${styles.formDate}`}
                    value={searchParams.checkOut}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="col-md-2">
                <label className={styles.formLabel}>Guests</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiUsers />
                  </span>
                  <select
                    name="guests"
                    className={`${styles.formControl} ${styles.formSelect}`}
                    value={searchParams.guests}
                    onChange={handleInputChange}
                  >
                  {[1, 2, 3, 4, "5+"].map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n !== 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
                </div>
              </div>
            </>
          )}

          {activeTab === "packages" && (
            <>
              <div className="col-md-4">
                <label className={styles.formLabel}>Destination</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiMapPin />
                  </span>
                <input
                  type="text"
                  name="destination"
                  className={`${styles.formControl} ${styles.formInput}`}
                  placeholder="Where do you want to go?"
                  value={searchParams.destination}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className={styles.formLabel}>Departure</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiCalendar />
                  </span>
                <input
                  type="date"
                  name="departureDate"
                  className={`${styles.formControl} ${styles.formInput} ${styles.formDate}`}
                  value={searchParams.departureDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className={styles.formLabel}>Duration</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiCalendar />
                  </span>
                <select
                  name="duration"
                  className={`${styles.formControl} ${styles.formSelect}`}
                  value={searchParams.duration}
                  onChange={handleInputChange}
                >
                  <option value="3">3-5 Days</option>
                  <option value="7">7 Days</option>
                  <option value="10">10 Days</option>
                  <option value="14">14+ Days</option>
                </select>
                </div>
              </div>
            </div>
            <div className="row g-3">
              <div className="col-md-2">
                <label className={styles.formLabel}>Travelers</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputGroupText}>
                    <FiUsers />
                  </span>
                  <select
                    name="travelers"
                    className={`${styles.formControl} ${styles.formSelect}`}
                    value={searchParams.travelers}
                    onChange={handleInputChange}
                  >
                  {travelerOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                </div>
              </div>
            </div>
            </div>
            </>
          )}

          <div className="col-12">
            <button type="submit" className={styles.searchButton}>
              <FiSearch className="me-2" /> Search {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
