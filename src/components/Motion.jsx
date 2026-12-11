
import { motion } from 'framer-motion';

// Page enter animation (fade + slide up)
export const PageTransition = ({
  children,
  className = ''
}) => (
  <motion.div
    className={className}
    initial={{
      opacity: 0,
      y: 24
    }}
    animate={{
      opacity: 1,
      y: 0
    }}
    transition={{
      duration: 0.45,
      ease: 'easeOut'
    }}
  >
    {children}
  </motion.div>
);

// Reveal elements when they enter the viewport
export const Reveal = ({
  children,
  delay = 0,
  y = 30,
  className = ''
}) => (
  <motion.div
    className={className}
    initial={{
      opacity: 0,
      y
    }}
    whileInView={{
      opacity: 1,
      y: 0
    }}
    viewport={{
      once: true,
      margin: '-60px'
    }}
    transition={{
      duration: 0.5,
      delay,
      ease: 'easeOut'
    }}
  >
    {children}
  </motion.div>
);

// Stagger animation for parent containers
export const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07
    }
  }
};

// Animation for individual child items
export const item = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4
    }
  }
};
