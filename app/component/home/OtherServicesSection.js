'use client';
import { motion } from 'framer-motion';
import { FaPlane, FaTrain, FaBus, FaShip, FaTaxi, FaUmbrellaBeach } from 'react-icons/fa';
import styles from './otherServicesStyles.module.css';

const services = [
  {
    id: 1,
    title: 'Flights',
    description: 'Book domestic and international flights to your dream destinations.',
    icon: <FaPlane className={styles.serviceIcon} />,
  },
  {
    id: 2,
    title: 'Trains',
    description: 'Comfortable and scenic train journeys across the country.',
    icon: <FaTrain className={styles.serviceIcon} />,
  },
  {
    id: 3,
    title: 'Buses',
    description: 'Affordable bus tickets with multiple boarding points.',
    icon: <FaBus className={styles.serviceIcon} />,
  },
  {
    id: 4,
    title: 'Cruises',
    description: 'Luxury cruise packages to exotic locations.',
    icon: <FaShip className={styles.serviceIcon} />,
  },
  {
    id: 5,
    title: 'Airport Transfers',
    description: 'Hassle-free airport transfers to your hotel.',
    icon: <FaTaxi className={styles.serviceIcon} />,
  },
  {
    id: 6,
    title: 'Holiday Packages',
    description: 'All-inclusive holiday packages with the best deals.',
    icon: <FaUmbrellaBeach className={styles.serviceIcon} />,
  },
];

const OtherServicesSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className={styles.servicesSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Explore Other Services</h2>
        <p className={styles.sectionSubtitle}>Discover a wide range of travel services to make your journey comfortable and memorable</p>
      </div>
      
      <motion.div 
        className={styles.servicesGrid}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service) => (
          <motion.div 
            key={service.id} 
            className={styles.serviceCard}
            variants={item}
            whileHover={{ y: -5 }}
          >
            <div className={styles.serviceIconContainer}>
              {service.icon}
            </div>
            <h3 className={styles.serviceTitle}>{service.title}</h3>
            <p className={styles.serviceDescription}>{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default OtherServicesSection;
