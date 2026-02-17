import type { Variants, Transition } from 'framer-motion';

// Premium spring transitions (jeton.com style)
export const springTransition: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
  mass: 0.8,
};

export const smoothTransition: Transition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94],
};

export const quickTransition: Transition = {
  duration: 0.3,
  ease: [0.4, 0, 0.2, 1],
};

// Fade in with upward motion (premium feel)
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springTransition,
  },
  exit: { opacity: 0, y: 16, transition: quickTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: smoothTransition },
  exit: { opacity: 0, transition: quickTransition },
};

// Stagger container (jeton.com staggered reveals)
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
  exit: {},
};

// Card hover (premium lift + glow)
export const cardHover: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: '0 10px 40px -10px rgb(0 0 0 / 0.08)',
    transition: springTransition,
  },
  hover: {
    y: -8,
    scale: 1.01,
    boxShadow: '0 24px 60px -12px rgb(34 211 238 / 0.25)',
    transition: springTransition,
  },
};

// Floating glow animation
export const floatGlow = {
  animate: {
    y: [0, -12, 0],
    opacity: [0.5, 1, 0.5],
    scale: [1, 1.05, 1],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Magnetic hover effect (jeton.com style)
export const magneticHover = {
  rest: { scale: 1, x: 0, y: 0 },
  hover: {
    scale: 1.05,
    transition: springTransition,
  },
};

// Scale in animation
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
  },
};

// Slide in from sides
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
};

// Parallax effect
export const parallaxVariants = {
  initial: { y: 0 },
  animate: {
    y: [0, -20],
    transition: {
      duration: 10,
      repeat: Infinity,
      repeatType: 'reverse' as const,
      ease: 'easeInOut',
    },
  },
};
