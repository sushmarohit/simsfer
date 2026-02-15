import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lock, FileCheck, Server } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Card } from '../atoms';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';

const ITEMS = [
  {
    icon: Lock,
    title: 'Encrypted & secure',
    description: 'All data is encrypted in transit and at rest. We never share your details.',
  },
  {
    icon: FileCheck,
    title: 'Licensed & regulated',
    description: 'We are licensed and supervised by financial authorities in multiple jurisdictions.',
  },
  {
    icon: Server,
    title: 'Secure infrastructure',
    description: 'Our systems are built to the highest standards and audited regularly.',
  },
];

export function SecuritySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="security"
      ref={ref}
      className="bg-white py-20 md:py-28"
      aria-label="Security and compliance"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14"
        >
          <motion.h2 variants={reducedMotion ? undefined : fadeInUp} className="text-3xl font-bold text-slate-900 md:text-4xl">
            Security & compliance
          </motion.h2>
          <motion.p
            variants={reducedMotion ? undefined : fadeInUp}
            transition={smoothTransition}
            className="mx-auto mt-4 max-w-xl text-slate-600"
          >
            Your data and payments are protected. We work with licensed operators worldwide.
          </motion.p>
        </motion.div>

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-6 md:grid-cols-3"
        >
          {ITEMS.map((item) => (
            <motion.div key={item.title} variants={reducedMotion ? undefined : fadeInUp}>
              <Card variant="glass" hover padding="lg" className="h-full text-center">
                <div className="mx-auto rounded-xl bg-primary-100 p-3 w-fit">
                  <item.icon className="h-6 w-6 text-primary-600" aria-hidden />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
