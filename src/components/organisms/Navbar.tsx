import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavbarShrunk } from '../../hooks/useScrollPosition';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button, ThemeToggle } from '../atoms';

const navLinks = [
  { label: 'Countries', href: '#hero' },
  { label: 'Plans', href: '#hero' },
  { label: 'Support', href: '#support' },
  { label: 'Coverage', href: '#coverage' },
];

export function Navbar() {
  const shrunk = useNavbarShrunk(60);
  const reducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200/80 dark:border-slate-800"
      initial={false}
      animate={{
        height: shrunk ? 64 : 80,
        paddingTop: shrunk ? 12 : 20,
        paddingBottom: shrunk ? 12 : 20,
      }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { type: 'spring', stiffness: 400, damping: 35 }
      }
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2 font-bold text-slate-900 dark:text-white no-underline focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 rounded-lg dark:focus:ring-offset-slate-900"
          aria-label="Simsfer home"
        >
          <img
            src="/logos/logo.svg"
            alt="Simsfer"
            className="h-8 w-auto sm:h-9 dark:brightness-0 dark:invert"
            width={140}
            height={36}
          />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors relative"
            >
              {link.label}
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600 dark:bg-cyan-400"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#hero"
            className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            Log in
          </a>
          <Button variant="primary" size="sm" onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })} magnetic className="dark:bg-cyan-500 dark:hover:bg-cyan-600 dark:text-slate-900">
            Get eSIM
          </Button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-2 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="ghost" fullWidth onClick={() => setMobileOpen(false)}>
                  Log in
                </Button>
                <Button variant="primary" fullWidth onClick={() => setMobileOpen(false)}>
                  Get eSIM
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
