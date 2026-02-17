import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Zap, Award } from 'lucide-react';
import { useeSIMStore } from '../../store/esimStore';
import { COUNTRIES, PLANS, REGIONS } from '../../data/esim';
import { Card } from '../atoms';
import { CountrySelector } from '../molecules/CountrySelector';
import type { eSIMPlan } from '../../types';

function PlanCard({ plan, selected, onSelect }: { plan: eSIMPlan; selected: boolean; onSelect: () => void }) {
  return (
    <motion.div
      layout
      className="cursor-pointer mb-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        variant="flat"
        padding="sm"
        className={`border-2 transition-all ${
          selected
            ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-500/10 shadow-lg shadow-cyan-500/20 dark:shadow-cyan-500/20'
            : 'border-slate-200 bg-slate-50 hover:border-cyan-400/50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-cyan-500/50'
        }`}
      >
        <button
          type="button"
          className="w-full text-left focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 rounded-xl"
          onClick={onSelect}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-slate-900 dark:text-white truncate">{plan.dataAmount}</span>
                {plan.bestSeller && (
                  <span className="inline-flex items-center gap-0.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-xs text-amber-600 dark:text-amber-300 shrink-0">
                    <Award className="h-3 w-3" />
                  </span>
                )}
                {plan.instantActivation && (
                  <span className="inline-flex items-center gap-0.5 rounded bg-cyan-500/20 px-1.5 py-0.5 text-xs text-cyan-600 dark:text-cyan-300 shrink-0">
                    <Zap className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-xl font-bold text-cyan-600 dark:text-cyan-400">${plan.price.toFixed(2)}</span>
                <span className="text-xs text-slate-500">{plan.currency}</span>
                <span className="ml-auto text-xs text-slate-500">{plan.validityDays}d</span>
              </div>
            </div>
          </div>
        </button>
      </Card>
    </motion.div>
  );
}

export function PlanDiscoveryPanel() {
  const {
    selectedCountry,
    selectedPlan,
    regionFilter,
    sortBy,
    setSelectedCountry,
    setSelectedPlan,
    setRegionFilter,
    setSortBy,
  } = useeSIMStore();

  const filteredAndSortedPlans = useMemo(() => {
    let list = PLANS;
    if (selectedCountry) {
      list = list.filter((p) => p.countryId === selectedCountry.id);
    }
    if (regionFilter) {
      list = list.filter((p) => {
        const c = COUNTRIES.find((x) => x.id === p.countryId);
        return c?.region === regionFilter;
      });
    }
    if (sortBy === 'price') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'data') {
      const order = (s: string) => (s === 'Unlimited' ? 999 : parseInt(s, 10) || 0);
      list = [...list].sort((a, b) => order(a.dataAmount) - order(b.dataAmount));
    }
    if (sortBy === 'validity') list = [...list].sort((a, b) => a.validityDays - b.validityDays);
    return list;
  }, [selectedCountry, regionFilter, sortBy]);

  const popularDestinations = COUNTRIES.filter((c) => c.popular).slice(0, 6);

  return (
    <Card variant="flat" padding="lg" className="space-y-6 border-slate-200 bg-white/80 dark:border-slate-700 dark:bg-slate-800/40 backdrop-blur">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Wifi className="h-5 w-5 text-cyan-500 dark:text-cyan-400" aria-hidden />
          Find your eSIM
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Search by country or region</p>
      </div>

      <CountrySelector
        value={selectedCountry}
        options={COUNTRIES}
        onChange={setSelectedCountry}
        placeholder="Search country or region"
        aria-label="Select destination"
      />

      <div>
        <p className="mb-2 text-sm font-medium text-slate-500 dark:text-slate-400">Popular destinations</p>
        <div className="flex flex-wrap gap-2">
          {popularDestinations.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCountry(selectedCountry?.id === c.id ? null : c)}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 ${
                selectedCountry?.id === c.id
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300'
                  : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
              }`}
            >
              {c.flag} {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-slate-500 dark:text-slate-400">Region:</span>
        {REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRegionFilter(regionFilter === r.id ? null : r.id)}
            className={`rounded-lg px-3 py-1 text-sm transition-colors ${
              regionFilter === r.id ? 'bg-cyan-500/30 text-cyan-700 dark:text-cyan-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500 dark:text-slate-400">Plans</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'price' | 'data' | 'validity')}
          className="rounded-lg border border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800 px-3 py-1.5 text-sm text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
          aria-label="Sort plans"
        >
          <option value="price">Sort by price</option>
          <option value="data">Sort by data</option>
          <option value="validity">Sort by validity</option>
        </select>
      </div>

      <div className="max-h-[320px] overflow-y-auto overflow-x-hidden">
        {filteredAndSortedPlans.length === 0 ? (
          <p className="py-8 text-center text-slate-500 dark:text-slate-500">Select a country or region to see plans</p>
        ) : (
          <div className="space-y-2 pr-2">
            {filteredAndSortedPlans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                selected={selectedPlan?.id === plan.id}
                onSelect={() => setSelectedPlan(selectedPlan?.id === plan.id ? null : plan)}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
