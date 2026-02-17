import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, QrCode, Smartphone } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';

const STEPS = [
  {
    step: 1,
    icon: Search,
    title: 'Choose your plan',
    description: 'Search by country or region, pick the data and validity that fits your trip.',
  },
  {
    step: 2,
    icon: QrCode,
    title: 'Get your QR code',
    description: 'Pay and receive your eSIM QR code by email within minutes. No shipping.',
  },
  {
    step: 3,
    icon: Smartphone,
    title: 'Activate & go',
    description: 'Scan the QR in your phone settings, install the eSIM, and stay connected abroad.',
  },
];

export function HoweSIMWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-slate-900 py-20 md:py-28" aria-label="How eSIM works">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          ref={ref}
          className="text-center mb-14"
        >
          <motion.h2 variants={reducedMotion ? undefined : fadeInUp} className="text-3xl font-bold text-white md:text-4xl">
            How eSIM works
          </motion.h2>
          <motion.p
            variants={reducedMotion ? undefined : fadeInUp}
            transition={smoothTransition}
            className="mx-auto mt-4 max-w-xl text-slate-400"
          >
            Three steps to instant connectivity in 150+ countries.
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-1/2 hidden h-0.5 w-full -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent lg:block" />
          <motion.ul
            variants={reducedMotion ? undefined : staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid gap-10 lg:grid-cols-3 lg:gap-6"
          >
            {STEPS.map((s) => (
              <motion.li
                key={s.step}
                variants={reducedMotion ? undefined : fadeInUp}
                className="relative flex flex-col items-center text-center"
              >
                <motion.div
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                  whileHover={reducedMotion ? undefined : { 
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    boxShadow: '0 20px 40px -10px rgb(34 211 238 / 0.3)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <motion.div
                    animate={reducedMotion ? undefined : {
                      y: [0, -4, 0],
                      transition: { duration: 2, repeat: Infinity, delay: s.step * 0.3 },
                    }}
                  >
                    <s.icon className="h-7 w-7 text-cyan-400" aria-hidden />
                  </motion.div>
                </motion.div>
                <span className="mt-4 text-sm font-semibold text-cyan-400">Step {s.step}</span>
                <h3 className="mt-1 font-semibold text-white">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-slate-400">{s.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
