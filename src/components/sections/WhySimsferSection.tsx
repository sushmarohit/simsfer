import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Globe, Percent } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Card } from '../atoms';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant activation',
    description: 'Get your eSIM QR code by email within minutes. No shipping, no waiting.',
  },
  {
    icon: Shield,
    title: 'Secure & reliable',
    description: 'Your data and payment details are protected. Partner networks in 150+ countries.',
  },
  {
    icon: Globe,
    title: 'Global coverage',
    description: 'One app, 150+ countries. Regional and country-specific plans at transparent prices.',
  },
  {
    icon: Percent,
    title: 'Transparent pricing',
    description: 'See the full price upfront. No roaming shock, no hidden fees.',
  },
];

export function WhySimsferSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="why"
      ref={ref}
      className="bg-slate-50 py-20 md:py-28"
      aria-label="Why choose Simsfer"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14"
        >
          <motion.h2 variants={reducedMotion ? undefined : fadeInUp} className="text-3xl font-bold text-slate-900 md:text-4xl">
            Why Simsfer
          </motion.h2>
          <motion.p
            variants={reducedMotion ? undefined : fadeInUp}
            transition={smoothTransition}
            className="mx-auto mt-4 max-w-xl text-slate-600"
          >
            Built for travelers and remote workers who need reliable data abroad.
          </motion.p>
        </motion.div>

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              variants={reducedMotion ? undefined : fadeInUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Card variant="elevated" hover padding="lg" className="h-full">
                <motion.div
                  className="rounded-xl bg-cyan-100 dark:bg-cyan-500/20 p-3 w-fit"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    animate={reducedMotion ? undefined : {
                      y: [0, -3, 0],
                      transition: { duration: 2, repeat: Infinity, delay: i * 0.2 },
                    }}
                  >
                    <f.icon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" aria-hidden />
                  </motion.div>
                </motion.div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
