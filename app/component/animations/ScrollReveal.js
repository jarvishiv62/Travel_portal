'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export const ScrollReveal = ({ children, delay = 0, direction = 'up', distance = 20, fullWidth = true, ...props }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
      x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        delay: delay * 0.1,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variants}
      style={fullWidth ? { width: '100%' } : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StaggerContainer = ({ children, delay = 0, ...props }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ staggerChildren: 0.1, delayChildren: delay * 0.1 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const FadeIn = ({ children, delay = 0, ...props }) => (
  <ScrollReveal delay={delay} distance={0} {...props}>
    {children}
  </ScrollReveal>
);

export const SlideUp = ({ children, delay = 0, ...props }) => (
  <ScrollReveal delay={delay} direction="up" {...props}>
    {children}
  </ScrollReveal>
);

export const SlideDown = ({ children, delay = 0, ...props }) => (
  <ScrollReveal delay={delay} direction="down" {...props}>
    {children}
  </ScrollReveal>
);

export const SlideLeft = ({ children, delay = 0, ...props }) => (
  <ScrollReveal delay={delay} direction="left" {...props}>
    {children}
  </ScrollReveal>
);

export const SlideRight = ({ children, delay = 0, ...props }) => (
  <ScrollReveal delay={delay} direction="right" {...props}>
    {children}
  </ScrollReveal>
);
