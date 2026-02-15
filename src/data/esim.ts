import type { Country, eSIMPlan, RegionId } from '../types';

export const REGIONS: { id: RegionId; label: string }[] = [
  { id: 'europe', label: 'Europe' },
  { id: 'asia', label: 'Asia' },
  { id: 'americas', label: 'Americas' },
  { id: 'global', label: 'Global' },
];

export const COUNTRIES: Country[] = [
  { id: 'uk', name: 'United Kingdom', code: 'GB', flag: '🇬🇧', region: 'europe', popular: true },
  { id: 'france', name: 'France', code: 'FR', flag: '🇫🇷', region: 'europe', popular: true },
  { id: 'spain', name: 'Spain', code: 'ES', flag: '🇪🇸', region: 'europe', popular: true },
  { id: 'germany', name: 'Germany', code: 'DE', flag: '🇩🇪', region: 'europe', popular: true },
  { id: 'italy', name: 'Italy', code: 'IT', flag: '🇮🇹', region: 'europe', popular: true },
  { id: 'japan', name: 'Japan', code: 'JP', flag: '🇯🇵', region: 'asia', popular: true },
  { id: 'thailand', name: 'Thailand', code: 'TH', flag: '🇹🇭', region: 'asia', popular: true },
  { id: 'uae', name: 'UAE', code: 'AE', flag: '🇦🇪', region: 'asia', popular: true },
  { id: 'india', name: 'India', code: 'IN', flag: '🇮🇳', region: 'asia', popular: true },
  { id: 'usa', name: 'United States', code: 'US', flag: '🇺🇸', region: 'americas', popular: true },
  { id: 'canada', name: 'Canada', code: 'CA', flag: '🇨🇦', region: 'americas' },
  { id: 'australia', name: 'Australia', code: 'AU', flag: '🇦🇺', region: 'global' },
  { id: 'eu-region', name: 'Europe (30+ countries)', code: 'EU', flag: '🇪🇺', region: 'europe' },
  { id: 'asia-region', name: 'Asia (15+ countries)', code: 'AS', flag: '🌏', region: 'asia' },
];

export const PLANS: eSIMPlan[] = [
  { id: 'uk-1gb-7', countryId: 'uk', dataAmount: '1GB', validityDays: 7, price: 4.99, currency: 'USD', networkProviders: ['O2', 'Vodafone', 'EE'], coverage: ['4G LTE'], bestSeller: true, instantActivation: true },
  { id: 'uk-5gb-15', countryId: 'uk', dataAmount: '5GB', validityDays: 15, price: 9.99, currency: 'USD', networkProviders: ['O2', 'Vodafone', 'EE'], coverage: ['4G LTE', '5G'], instantActivation: true },
  { id: 'uk-unl-30', countryId: 'uk', dataAmount: 'Unlimited', validityDays: 30, price: 24.99, currency: 'USD', networkProviders: ['O2', 'Vodafone', 'EE', 'Three'], coverage: ['4G LTE', '5G'], bestSeller: true, instantActivation: true },
  { id: 'france-3gb-7', countryId: 'france', dataAmount: '3GB', validityDays: 7, price: 5.99, currency: 'USD', networkProviders: ['Orange', 'SFR'], coverage: ['4G LTE'], instantActivation: true },
  { id: 'france-10gb-30', countryId: 'france', dataAmount: '10GB', validityDays: 30, price: 14.99, currency: 'USD', networkProviders: ['Orange', 'SFR', 'Bouygues'], coverage: ['4G LTE', '5G'], bestSeller: true, instantActivation: true },
  { id: 'japan-5gb-7', countryId: 'japan', dataAmount: '5GB', validityDays: 7, price: 12.99, currency: 'USD', networkProviders: ['NTT', 'SoftBank', 'KDDI'], coverage: ['4G LTE'], instantActivation: true },
  { id: 'japan-unl-30', countryId: 'japan', dataAmount: 'Unlimited', validityDays: 30, price: 34.99, currency: 'USD', networkProviders: ['NTT', 'SoftBank', 'KDDI'], coverage: ['4G LTE', '5G'], bestSeller: true, instantActivation: true },
  { id: 'uae-3gb-15', countryId: 'uae', dataAmount: '3GB', validityDays: 15, price: 8.99, currency: 'USD', networkProviders: ['Etisalat', 'du'], coverage: ['4G LTE'], instantActivation: true },
  { id: 'usa-5gb-30', countryId: 'usa', dataAmount: '5GB', validityDays: 30, price: 15.99, currency: 'USD', networkProviders: ['AT&T', 'T-Mobile'], coverage: ['4G LTE', '5G'], instantActivation: true },
  { id: 'eu-region-1gb-7', countryId: 'eu-region', dataAmount: '1GB', validityDays: 7, price: 6.99, currency: 'USD', networkProviders: ['Multiple'], coverage: ['4G LTE'], instantActivation: true },
  { id: 'eu-region-10gb-30', countryId: 'eu-region', dataAmount: '10GB', validityDays: 30, price: 19.99, currency: 'USD', networkProviders: ['Multiple'], coverage: ['4G LTE', '5G'], bestSeller: true, instantActivation: true },
];

export const PAYMENT_METHODS = [
  { id: 'card', type: 'card' as const, label: 'Credit / Debit Card', icon: 'credit-card' },
  { id: 'paypal', type: 'paypal' as const, label: 'PayPal', icon: 'paypal' },
  { id: 'apple', type: 'apple' as const, label: 'Apple Pay', icon: 'apple' },
];

export const TAX_PERCENT = 0;
export const CURRENCY = 'USD';
