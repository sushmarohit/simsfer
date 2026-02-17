import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { smoothTransition, springTransition } from '../../styles/motion';

export function GlobalMapSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="coverage"
      ref={ref}
      className="bg-slate-50 py-20 md:py-28"
      aria-label="Global coverage"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={smoothTransition}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Global coverage</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            eSIM coverage in 150+ countries. Same transparent pricing wherever you travel.
          </p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 40 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 40 }}
          transition={springTransition}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-card"
          whileHover={reducedMotion ? undefined : {
            scale: 1.02,
            boxShadow: '0 30px 60px -15px rgb(34 211 238 / 0.25)',
            transition: springTransition,
          }}
        >
          <div
            className="aspect-[2/1] w-full bg-gradient-to-br from-primary-50 via-slate-50 to-teal-50"
            aria-hidden
          >
            <svg
              viewBox="0 0 800 400"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="800" height="400" fill="url(#grid)" />
              <path
                d="M 200 120 Q 350 80 500 120 T 600 140 L 620 180 L 580 220 L 520 200 L 480 240 L 400 220 L 380 260 L 320 240 L 280 200 L 220 180 Z"
                fill="rgba(26, 135, 245, 0.12)"
                stroke="rgba(26, 135, 245, 0.35)"
                strokeWidth="1.5"
              />
              <path
                d="M 100 180 L 180 160 L 260 200 L 240 260 L 160 280 L 80 240 Z"
                fill="rgba(20, 184, 166, 0.12)"
                stroke="rgba(20, 184, 166, 0.35)"
                strokeWidth="1.5"
              />
              <path
                d="M 420 260 L 520 240 L 600 280 L 620 320 L 560 360 L 480 340 L 440 300 Z"
                fill="rgba(99, 102, 241, 0.1)"
                stroke="rgba(99, 102, 241, 0.3)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="400"
                cy="200"
                r="8"
                fill="rgb(34, 211, 238)"
                opacity="0.8"
                animate={reducedMotion ? undefined : {
                  r: [8, 12, 8],
                  opacity: [0.8, 1, 0.8],
                  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                }}
              />
              <motion.circle
                cx="180"
                cy="220"
                r="6"
                fill="rgb(20, 184, 166)"
                opacity="0.8"
                animate={reducedMotion ? undefined : {
                  r: [6, 10, 6],
                  opacity: [0.8, 1, 0.8],
                  transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                }}
              />
              <motion.circle
                cx="520"
                cy="300"
                r="6"
                fill="rgb(99, 102, 241)"
                opacity="0.8"
                animate={reducedMotion ? undefined : {
                  r: [6, 10, 6],
                  opacity: [0.8, 1, 0.8],
                  transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                }}
              />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-black/50 to-transparent p-6 text-white">
            <motion.img
              src="/logos/logo.svg"
              alt="Simsfer"
              className="h-7 w-auto brightness-0 invert opacity-95"
              width={120}
              height={28}
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            />
            <p className="text-sm font-medium">150+ countries · 50+ currencies · One account</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
