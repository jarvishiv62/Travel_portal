"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import styles from './Footer.module.css';

// Footer data structure
const footerData = {
  about: {
    title: 'About Innovilla',
    description: 'We are dedicated to providing the best travel experiences with our carefully curated tours and packages. Let us help you create unforgettable memories.',
    socialLinks: [
      { id: 'facebook', icon: <FaFacebookF />, url: 'facebook.com', label: 'Facebook' },
      { id: 'twitter', icon: <FaTwitter />, url: 'l', label: 'Twitter' },
      { id: 'instagram', icon: <FaInstagram />, url: '#', label: 'Instagram' },
      { id: 'linkedin', icon: <FaLinkedinIn />, url: 'linkedin.com', label: 'LinkedIn' },
      { id: 'youtube', icon: <FaYoutube />, url: 'youtube.com', label: 'YouTube' },
    ]
  },
  quickLinks: {
    title: 'Quick Links',
    links: [
      { id: 'about', name: 'About Us', path: '/about' },
      { id: 'destinations', name: 'Destinations', path: '/destinations' },
      { id: 'tours', name: 'Tour Packages', path: '/tours' },
      { id: 'guide', name: 'Travel Guide', path: '/guide' },
      { id: 'gallery', name: 'Gallery', path: '/gallery' },
    ]
  },
  support: {
    title: 'Support',
    links: [
      { id: 'contact', name: 'Contact Us', path: '/contact' },
      { id: 'faq', name: 'FAQs', path: '/faq' },
      { id: 'privacy', name: 'Privacy Policy', path: '/privacy' },
      { id: 'terms', name: 'Terms & Conditions', path: '/terms' },
      { id: 'blog', name: 'Blog', path: '/blog' },
    ]
  },
  contact: {
    title: 'Contact Info',
    info: [
      { id: 'address', icon: <FaMapMarkerAlt />, text: 'Maldahiya, Varanasi' },
      { id: 'phone', icon: <FaPhoneAlt />, text: '+91 9876543210' },
      { id: 'email', icon: <FaEnvelope />, text: 'info@travelportal.com' },
    ],
    newsletter: {
      title: 'Newsletter',
      description: 'Subscribe to our newsletter for the latest travel deals and updates.'
    }
  },
  bottomLinks: [
    { id: 'privacy', name: 'Privacy Policy', path: '/privacy' },
    { id: 'terms', name: 'Terms & Conditions', path: '/terms' },
    { id: 'sitemap', name: 'Sitemap', path: '/sitemap' },
  ]
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { about, quickLinks, support, contact, bottomLinks } = footerData;

  return (
    <footer className={`position-relative text-white ${styles.footer}`}>
      {/* Background Image with Overlay */}
      <div className="position-absolute top-0 start-0 w-100 h-100">
        <Image
          src="/assets/image/bluebg.jpg"
          alt="Footer Background"
          fill
          priority
          className="object-fit-cover"
        />
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-25"></div>
      </div>

      {/* Main Footer Content */}
      <div className="container-fluid px-3 px-lg-5 position-relative py-5">
        <div className="row g-4 gx-lg-5">
          {/* About Section */}
          <div className="col-lg-3 col-md-6 px-lg-4">
            <div className="mb-4">
              <h3 className="h5 fw-bold mb-4 text-white">{about.title}</h3>
              <p className="mb-4 text-white">
                {about.description}
              </p>
              <div className="d-flex gap-3">
                {about.socialLinks.map((social) => (
                  <a 
                    key={social.id}
                    href={social.url} 
                    className="d-flex align-items-center justify-content-center bg-primary bg-opacity-25 rounded-circle text-white text-decoration-none"
                    style={{ width: '36px', height: '36px' }}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6 px-lg-3">
            <h3 className="h5 fw-bold mb-4 text-white">{quickLinks.title}</h3>
            <ul className="list-unstyled">
              {quickLinks.links.map((link) => (
                <li key={link.id} className="mb-2">
                  <Link href={link.path} className="text-white text-decoration-none d-flex align-items-center gap-2">
                    <i className="fas fa-chevron-right small"></i>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-6 px-lg-3">
            <h3 className="h5 fw-bold mb-4 text-white">{support.title}</h3>
            <ul className="list-unstyled">
              {support.links.map((link) => (
                <li key={link.id} className="mb-2">
                  <Link href={link.path} className="text-white text-decoration-none d-flex align-items-center gap-2">
                    <i className="fas fa-chevron-right small"></i>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div className="col-lg-4 col-md-6 px-lg-4">
            <div className="row">
              <div className="col-12">
                <h3 className="h5 fw-bold mb-4 text-white">{contact.title}</h3>
                <ul className="list-unstyled">
                  {contact.info.map((item) => (
                    <li key={item.id} className="mb-3 d-flex align-items-start gap-3">
                      <span className="text-primary mt-1">{item.icon}</span>
                      <span className="text-white">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="col-12 mt-4">
                <h5 className="fw-bold mb-3 text-white">{contact.newsletter.title}</h5>
                <p className="small text-white mb-2">{contact.newsletter.description}</p>
                <form className="d-flex">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="form-control rounded-0 rounded-start"
                    required 
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary rounded-0 rounded-end d-flex align-items-center justify-content-center"
                    style={{ width: '45px' }}
                  >
                    <FaPaperPlane />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-top border-secondary border-opacity-75 pt-4 mt-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mx-n3 mx-lg-n4">
            <p className="mb-3 mb-md-0 text-white">&copy; {currentYear} Innovilla. All rights reserved.</p>
            <div className="d-flex gap-4">
              {bottomLinks.map((link, index) => (
                <React.Fragment key={link.id}>
                  <Link 
                    href={link.path} 
                    className="text-white text-decoration-none"
                  >
                    {link.name}
                  </Link>
                  {index < bottomLinks.length - 1 && (
                    <span className="text-white">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
