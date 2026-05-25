import type { ChartRange, MetalDetails, MetalHistory, MetalId, MetalPrice } from '../types/metal.types';
import { metalPriceService } from '../services/metalPriceService';

export const metalApi = {
  fetchPrice: (metal: MetalId): Promise<MetalPrice> =>
    metalPriceService.getPrice(metal),

  fetchDetails: (metal: MetalId): Promise<MetalDetails> =>
    metalPriceService.getDetails(metal),

  fetchHistory: (metal: MetalId, range: ChartRange): Promise<MetalHistory> =>
    metalPriceService.getHistory(metal, range),
};
