import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Smartphone, CheckCircle } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Card } from '../atoms';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';

const DEVICES = [
  'iPhone XR and later (eSIM)',
  'iPhone 12, 13, 14, 15 series',
  'Samsung Galaxy S20+ and newer',
  'Google Pixel 3 and later',
  'Most dual-SIM Android (eSIM)',
];

export function DeviceCompatibilitySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="support"
      ref={ref}
      className="bg-slate-800/40 py-20 md:py-28"
      aria-label="Device compatibility"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14"
        >
          <motion.h2 variants={reducedMotion ? undefined : fadeInUp} className="text-3xl font-bold text-white md:text-4xl">
            Device compatibility
          </motion.h2>
          <motion.p
            variants={reducedMotion ? undefined : fadeInUp}
            transition={smoothTransition}
            className="mx-auto mt-4 max-w-xl text-slate-400"
          >
            Works with eSIM-compatible phones. Check your device before buying.
          </motion.p>
        </motion.div>

        <motion.div
          variants={reducedMotion ? undefined : fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mx-auto max-w-2xl"
        >
          <Card variant="flat" padding="lg" className="border-slate-600 bg-slate-800/80">
            <div className="flex items-start gap-4">
              <motion.div
                className="rounded-xl bg-cyan-500/20 p-3"
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  animate={reducedMotion ? undefined : {
                    y: [0, -4, 0],
                    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <Smartphone className="h-8 w-8 text-cyan-400" aria-hidden />
                </motion.div>
              </motion.div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">Supported devices</h3>
                <ul className="mt-3 space-y-2">
                  {DEVICES.map((d, i) => (
                    <motion.li
                      key={d}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="flex items-center gap-2 text-sm text-slate-300"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : { scale: 0 }}
                        transition={{ delay: 0.15 + i * 0.1, type: 'spring', stiffness: 500 }}
                      >
                        <CheckCircle className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden />
                      </motion.div>
                      {d}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
