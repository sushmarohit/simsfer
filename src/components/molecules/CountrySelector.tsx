import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import type { Country } from '../../types';

interface CountrySelectorProps {
  value: Country | null;
  options: Country[];
  onChange: (c: Country) => void;
  label?: string;
  placeholder?: string;
  'aria-label'?: string;
}

export function CountrySelector({
  value,
  options,
  onChange,
  label,
  placeholder = 'Search country or region',
  'aria-label': ariaLabel,
}: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? options.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.code.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  return (
    <div className="relative">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>
      )}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800/80 px-4 py-3 text-left transition-colors hover:border-cyan-500/50 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel ?? label ?? 'Select country'}
      >
        <span className="flex items-center gap-2">
          {value ? (
            <>
              <span className="text-xl" aria-hidden>{value.flag}</span>
              <span className="font-medium text-slate-900 dark:text-white">{value.name}</span>
            </>
          ) : (
            <span className="text-slate-500 dark:text-slate-400">{placeholder}</span>
          )}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}>
          <ChevronDown className="h-5 w-5 text-slate-500 dark:text-slate-400" />
        </motion.span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-10" aria-hidden onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 shadow-xl"
            >
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-600 px-3 py-2">
                <Search className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500 focus:outline-none"
                  autoFocus
                />
              </div>
              <ul role="listbox" className="max-h-56 overflow-auto py-1">
                {filtered.map((c) => (
                  <li key={c.id} role="option" aria-selected={value?.id === c.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(c);
                        setOpen(false);
                        setQuery('');
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2.5 text-left hover:bg-slate-100 dark:hover:bg-slate-700/50 ${
                        value?.id === c.id ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300' : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="text-xl">{c.flag}</span>
                      <span className="font-medium">{c.name}</span>
                      {c.popular && (
                        <span className="ml-auto rounded bg-cyan-500/30 px-1.5 py-0.5 text-xs text-cyan-300">
                          Popular
                        </span>
                      )}
                    </button>
                  </li>
                ))}
                {filtered.length === 0 && (
                  <li className="px-4 py-4 text-center text-sm text-slate-500">No countries found</li>
                )}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
