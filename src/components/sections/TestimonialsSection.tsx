import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { TESTIMONIALS } from '../../data/testimonials';
import { Card } from '../atoms';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-white py-20 md:py-28" aria-label="Customer testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14"
        >
          <motion.h2 variants={reducedMotion ? undefined : fadeInUp} className="text-3xl font-bold text-slate-900 md:text-4xl">
            Loved by customers
          </motion.h2>
          <motion.p
            variants={reducedMotion ? undefined : fadeInUp}
            transition={smoothTransition}
            className="mx-auto mt-4 max-w-xl text-slate-600"
          >
            See why travelers and remote workers choose Simsfer eSIM.
          </motion.p>
        </motion.div>

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              variants={reducedMotion ? undefined : fadeInUp}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Card variant="elevated" hover padding="lg" className="h-full flex flex-col">
                <motion.p
                  className="text-slate-700 dark:text-slate-300 flex-1"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  &ldquo;{t.quote}&rdquo;
                </motion.p>
                <div className="mt-6 flex items-center gap-3">
                  <motion.div
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 dark:bg-cyan-500/20 text-sm font-semibold text-cyan-700 dark:text-cyan-300"
                    aria-hidden
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {t.avatar}
                  </motion.div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{t.author}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
