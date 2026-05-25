import type { MetalId } from '../types/metal.types';

export interface MetalConfig {
  id: MetalId;
  name: string;
  symbol: string;
  basePrice: number;
  volatility: number;
}

export const METALS: readonly MetalConfig[] = [
  { id: 'gold', name: 'Gold', symbol: 'XAU', basePrice: 2345.5, volatility: 0.008 },
  { id: 'silver', name: 'Silver', symbol: 'XAG', basePrice: 28.42, volatility: 0.012 },
  { id: 'platinum', name: 'Platinum', symbol: 'XPT', basePrice: 982.3, volatility: 0.01 },
  { id: 'palladium', name: 'Palladium', symbol: 'XPD', basePrice: 1045.8, volatility: 0.015 },
] as const;

export const METAL_IDS: MetalId[] = METALS.map(m => m.id);

export const getMetalConfig = (id: MetalId): MetalConfig =>
  METALS.find(m => m.id === id)!;
