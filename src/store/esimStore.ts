import { create } from 'zustand';
import type { Country, eSIMPlan, OrderSummary } from '../types';
import { TAX_PERCENT, CURRENCY } from '../data/esim';

type SortBy = 'price' | 'data' | 'validity';
type RegionFilter = string | null;

interface eSIMStore {
  selectedCountry: Country | null;
  selectedPlan: eSIMPlan | null;
  regionFilter: RegionFilter;
  sortBy: SortBy;
  email: string;
  paymentMethodId: string | null;
  setSelectedCountry: (c: Country | null) => void;
  setSelectedPlan: (p: eSIMPlan | null) => void;
  setRegionFilter: (r: RegionFilter) => void;
  setSortBy: (s: SortBy) => void;
  setEmail: (e: string) => void;
  setPaymentMethodId: (id: string | null) => void;
  orderSummary: OrderSummary | null;
  recalculateOrder: () => void;
}

function computeOrder(plan: eSIMPlan | null): OrderSummary | null {
  if (!plan) return null;
  const planPrice = plan.price;
  const taxAmount = (planPrice * TAX_PERCENT) / 100;
  const totalPayable = planPrice + taxAmount;
  return {
    planPrice,
    taxPercent: TAX_PERCENT,
    taxAmount,
    totalPayable,
    currency: plan.currency || CURRENCY,
  };
}

export const useeSIMStore = create<eSIMStore>((set, get) => ({
  selectedCountry: null,
  selectedPlan: null,
  regionFilter: null,
  sortBy: 'price',
  email: '',
  paymentMethodId: 'card',
  orderSummary: null,

  setSelectedCountry: (c) => set({ selectedCountry: c, selectedPlan: null }),
  setSelectedPlan: (p) => {
    set({ selectedPlan: p });
    set({ orderSummary: computeOrder(p) });
  },
  setRegionFilter: (r) => set({ regionFilter: r }),
  setSortBy: (s) => set({ sortBy: s }),
  setEmail: (e) => set({ email: e }),
  setPaymentMethodId: (id) => set({ paymentMethodId: id }),

  recalculateOrder: () => set({ orderSummary: computeOrder(get().selectedPlan) }),
}));
