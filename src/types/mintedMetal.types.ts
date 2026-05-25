import type { MetalId } from './metal.types';

export interface MintedMetalQuote {
  price: number;
  previousPrice: number;
  currency: string;
  unit: string;
  source: string;
  sourceLabel: string;
  sourceUrl: string;
  fixedAt: string;
}

export type MintedMetalQuotes = Record<MetalId, MintedMetalQuote>;

export interface MintedMetalPricesResponse {
  schema: string;
  updatedAt: string;
  metals: MintedMetalQuotes;
  updateSchedule?: {
    cadence: string;
    times: string[];
    days: string[];
  };
  publisher?: {
    name: string;
    url: string;
    attribution: string;
  };
}
