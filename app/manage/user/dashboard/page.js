"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiUser,
  FiClock,
  FiShoppingCart,
  FiLock,
  FiCreditCard,
  FiCheckCircle,
  FiMenu,
  FiHome,
  FiCalendar,
  FiPlusCircle,
  FiAlertCircle,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { usePathname } from "next/navigation";
import styles from "../dashboard.module.css";

const DashboardCard = ({ title, description, icon: Icon, href }) => (
  <Link href={href} className={styles.card}>
    <div className={styles.cardIcon}>
      <Icon size={24} />
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </Link>
);

const UserDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Close sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Navigation items for sidebar
  const navItems = [
    {
      title: "Dashboard",
      icon: FiHome,
      href: "/manage",
      active: pathname === "/manage",
    },
    {
      title: "Profile",
      icon: FiUser,
      href: "/manage/user/profile",
      active: pathname?.startsWith("/manage/user/profile"),
    },
    {
      title: "Bookings",
      icon: FiCalendar,
      href: "/manage/user/booking-history",
      active: pathname?.startsWith("/manage/user/booking-history"),
    },
    {
      title: "Cart",
      icon: FiShoppingCart,
      href: "/manage/user/cart",
      active: pathname?.startsWith("/manage/user/cart"),
    },
    {
      title: "Orders",
      icon: FiCheckCircle,
      href: "/manage/user/checkout-status",
      active: pathname?.startsWith("/manage/user/checkout-status"),
    },
    {
      title: "Change Password",
      icon: FiLock,
      href: "/manage/user/change-password",
      active: pathname?.startsWith("/manage/user/change-password"),
    },
  ];

  // Quick action items
  const quickActions = [
    {
      title: "New Booking",
      icon: FiPlusCircle,
      href: "/",
      color: "#3b82f6",
    },
    {
      title: "Upcoming Trips",
      icon: FiCalendar,
      href: "/manage/user/booking-history?filter=upcoming",
      color: "#10b981",
    },
    {
      title: "Special Offers",
      icon: FiAlertCircle,
      href: "/special-offers",
      color: "#f59e0b",
    },
    {
      title: "Account Settings",
      icon: FiSettings,
      href: "/manage/user/profile",
      color: "#8b5cf6",
    },
  ];

  const cards = [
    {
      title: "Profile",
      description: "View and update your personal information",
      icon: FiUser,
      href: "/manage/user/profile",
    },
    {
      title: "Booking History",
      description: "View your past and upcoming bookings",
      icon: FiClock,
      href: "/manage/user/booking-history",
    },
    {
      title: "Cart",
      description: "View items in your shopping cart",
      icon: FiShoppingCart,
      href: "/manage/user/cart",
    },
    {
      title: "Change Password",
      description: "Update your account password",
      icon: FiLock,
      href: "/manage/user/change-password",
    },
    {
      title: "Checkout",
      description: "Complete your purchase",
      icon: FiCreditCard,
      href: "/manage/user/checkout",
    },
    {
      title: "Order Status",
      description: "Track your order status",
      icon: FiCheckCircle,
      href: "/manage/user/checkout-status",
    },
  ];

  return (
    <div className={`${styles.dashboardContainer} pt-5`}>
      {/* Mobile Menu Toggle */}
      <button
        className={styles.menuToggle}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        <FiMenu size={24} />
      </button>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>My Account</h2>
        </div>
        <nav className={styles.navMenu}>
          {navItems.map((item, index) => (
            <div key={index} className={styles.navItem}>
              <Link
                href={item.href}
                className={`${styles.navLink} ${
                  item.active ? styles.active : ""
                }`}
              >
                <span className={styles.navIcon}>
                  <item.icon size={20} />
                </span>
                {item.title}
              </Link>
            </div>
          ))}
          <div
            className={styles.navItem}
            style={{ marginTop: "auto", marginBottom: "1rem" }}
          >
            <button
              className={styles.navLink}
              style={{ width: "100%", textAlign: "left" }}
            >
              <span className={styles.navIcon}>
                <FiLogOut size={20} />
              </span>
              Sign Out
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <h1 className={styles.dashboardTitle}>Dashboard</h1>
        <p className={styles.welcomeText}>
          Welcome back! What would you like to do today?
        </p>

        {/* Quick Actions */}
        <div className={styles.quickActions}>
          <h2 className={styles.quickActionsTitle}>Quick Actions</h2>
          <div className={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className={styles.quickAction}
              >
                <div
                  className={styles.quickActionIcon}
                  style={{
                    backgroundColor: `${action.color}15`,
                    color: action.color,
                  }}
                >
                  <action.icon size={30} />
                </div>
                <h3 className={styles.quickActionTitle}>{action.title}</h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <h2 style={{ marginBottom: "1.5rem", color: "#1e293b" }}>
          Your Dashboard
        </h2>
        <div className={styles.dashboardGrid}>
          {cards.map((card, index) => (
            <DashboardCard
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              href={card.href}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
