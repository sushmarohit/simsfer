import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { COUNTRIES } from '../../data/esim';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';

const popular = COUNTRIES.filter((c) => c.popular).slice(0, 8);

export function PopularDestinationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section
      ref={ref}
      className="border-y border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/30 py-12 md:py-16"
      aria-label="Popular destinations"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={smoothTransition}
          className="text-center text-sm font-medium uppercase tracking-wider text-cyan-600 dark:text-cyan-400/80"
        >
          Popular destinations
        </motion.p>
        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {popular.map((c) => (
            <motion.a
              key={c.id}
              href="#hero"
              variants={reducedMotion ? undefined : fadeInUp}
              whileHover={{ y: -6, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex flex-col items-center rounded-2xl border border-slate-200 dark:border-slate-600/50 bg-slate-50 dark:bg-slate-800/60 p-4 text-center transition-all hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              <motion.span
                className="text-3xl"
                aria-hidden
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {c.flag}
              </motion.span>
              <span className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{c.name}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
