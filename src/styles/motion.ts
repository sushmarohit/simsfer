import type { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
  exit: {},
};

export const springTransition = { type: 'spring' as const, stiffness: 300, damping: 30 };
export const smoothTransition = { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const };

export const cardHover = {
  rest: { y: 0, boxShadow: '0 10px 40px -10px rgb(0 0 0 / 0.08)' },
  hover: { y: -4, boxShadow: '0 20px 50px -12px rgb(0 0 0 / 0.15)' },
};

export const floatGlow = {
  animate: {
    y: [0, -8, 0],
    opacity: [0.6, 1, 0.6],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};
