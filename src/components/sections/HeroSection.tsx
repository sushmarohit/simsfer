import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { fadeInUp, staggerContainer, smoothTransition } from '../../styles/motion';
import { PlanDiscoveryPanel } from '../organisms/PlanDiscoveryPanel';
import { EsimCheckoutPanel } from '../organisms/eSIMCheckoutPanel';
import { Button } from '../atoms';

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-cyan-50/50 to-slate-100 pt-28 pb-20 md:pt-36 md:pb-28 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
      aria-label="Buy eSIM — Stay connected worldwide"
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.08),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)] pointer-events-none"
        animate={reducedMotion ? undefined : {
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.05, 1],
          transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-400/20 dark:bg-cyan-500/10 blur-3xl pointer-events-none"
        animate={reducedMotion ? undefined : {
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
          transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 h-72 w-72 rounded-full bg-cyan-300/20 dark:bg-cyan-400/10 blur-3xl pointer-events-none"
        animate={reducedMotion ? undefined : {
          x: [0, -20, 0],
          y: [0, 30, 0],
          scale: [1, 1.15, 1],
          transition: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 0L30 60M0 30L60 30\' stroke=\'rgba(34,211,238,0.06)\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E')] dark:bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 0L30 60M0 30L60 30\' stroke=\'rgba(34,211,238,0.03)\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E')] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-12 md:mb-16"
        >
          <motion.h1
            variants={reducedMotion ? undefined : fadeInUp}
            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Stay connected anywhere.
            <br />
            <span className="bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-600 dark:from-cyan-400 dark:via-teal-400 dark:to-cyan-500 bg-clip-text text-transparent">
              Instant eSIM, zero hassle.
            </span>
          </motion.h1>
          <motion.p
            variants={reducedMotion ? undefined : fadeInUp}
            transition={smoothTransition}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400"
          >
            Search countries, pick a data plan, and get your QR code in minutes. No physical SIM, no roaming shock.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.3 }}
          className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:max-w-6xl xl:mx-auto"
        >
          <div className="min-w-0">
            <PlanDiscoveryPanel />
          </div>
          <div id="checkout-panel" className="min-w-0 lg:pt-0 scroll-mt-24">
            <EsimCheckoutPanel />
          </div>
        </motion.div>

        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm p-4">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            magnetic
            className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold"
            onClick={() => document.getElementById('checkout-panel')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Buy eSIM
          </Button>
        </div>
        <div className="lg:hidden h-20" aria-hidden />

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-500">
          Instant activation · 150+ countries · No physical SIM
        </p>
      </div>
    </section>
  );
}
