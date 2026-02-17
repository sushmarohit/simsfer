import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../atoms';

export function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 py-20 md:py-28"
      aria-label="Get started"
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(255,255,255,0.08),transparent)]"
        animate={reducedMotion ? undefined : {
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.1, 1],
          transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        animate={reducedMotion ? undefined : {
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
          transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-teal-400/20 blur-3xl"
        animate={reducedMotion ? undefined : {
          x: [0, -30, 0],
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
          transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          initial={reducedMotion ? false : { opacity: 0, y: 30, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="text-3xl font-bold text-white md:text-4xl"
        >
          Ready to stay connected abroad?
        </motion.h2>
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.15 }}
          className="mt-4 text-lg text-cyan-100"
        >
          Get your eSIM in minutes. No physical SIM, no roaming shock.
        </motion.p>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-cyan-800 hover:bg-cyan-50 font-bold"
            onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
            magnetic
          >
            Get eSIM
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-white border-white/50 hover:bg-white/10"
            onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How it works
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
