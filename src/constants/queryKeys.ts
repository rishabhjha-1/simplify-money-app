import type { ChartRange, MetalId } from '../types/metal.types';

export const queryKeys = {
  metalPrice: (metal: MetalId) => ['metalPrice', metal] as const,
  metalDetails: (metal: MetalId) => ['metalDetails', metal] as const,
  metalHistory: (metal: MetalId, range: ChartRange) =>
    ['metalHistory', metal, range] as const,
  allPrices: () => ['metalPrice'] as const,
};
