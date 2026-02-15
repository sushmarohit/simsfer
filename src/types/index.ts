export type RegionId = 'europe' | 'asia' | 'americas' | 'global';

export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  region: RegionId;
  popular?: boolean;
}

export interface eSIMPlan {
  id: string;
  countryId: string;
  dataAmount: string; // '1GB' | '3GB' | '5GB' | '10GB' | 'Unlimited'
  validityDays: number;
  price: number;
  currency: string;
  networkProviders: string[];
  coverage: string[];
  bestSeller?: boolean;
  instantActivation?: boolean;
}

export interface OrderSummary {
  planPrice: number;
  taxPercent: number;
  taxAmount: number;
  totalPayable: number;
  currency: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple';
  label: string;
  icon: string;
}
