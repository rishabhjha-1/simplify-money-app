import { fetchMintedMetalPrices } from '../api/mintedMetalApi';
import { API_CONFIG } from '../constants/api';
import { getMetalConfig, METALS } from '../constants/metals';
import type {
  ChartRange,
  MetalDetails,
  MetalHistory,
  MetalId,
  MetalPrice,
} from '../types/metal.types';
import type { MintedMetalPricesResponse } from '../types/mintedMetal.types';
import { toIsoNow } from '../utils/dateUtils';
import { validatePriceData } from '../utils/errorUtils';
import {
  getMarketStatus,
  mapQuoteToHistory,
  mapResponseToMetalDetails,
  mapResponseToMetalPrice,
} from './metalPriceMapper';

// ---------------------------------------------------------------------------
// Mock fallback (set API_CONFIG.useMockApi = true for offline development)
// ---------------------------------------------------------------------------

const mockPriceCache = new Map<MetalId, number>();

const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));
const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

const buildMockMetalPrice = (metal: MetalId): MetalPrice => {
  const config = getMetalConfig(metal);
  const previous = mockPriceCache.get(metal) ?? config.basePrice;
  const delta = previous * randomBetween(-config.volatility, config.volatility);
  const price = Number(
    Math.max(previous + delta, config.basePrice * 0.85).toFixed(2),
  );
  mockPriceCache.set(metal, price);
  const changeAmount = Number((price - previous).toFixed(2));
  const changePercent = Number(((changeAmount / previous) * 100).toFixed(2));

  if (!validatePriceData(price)) {
    throw new Error(`Invalid price data received for ${config.name}`);
  }

  return {
    metal,
    name: config.name,
    symbol: config.symbol,
    currency: 'USD',
    price,
    changePercent,
    changeAmount,
    lastUpdated: toIsoNow(),
    marketStatus: getMarketStatus(),
  };
};

const buildMockMetalDetails = (metal: MetalId): MetalDetails => {
  const base = buildMockMetalPrice(metal);
  const spread = base.price * 0.012;
  return {
    ...base,
    previousClose: Number((base.price - base.changeAmount).toFixed(2)),
    previousOpen: Number((base.price - spread).toFixed(2)),
    todayHigh: Number((base.price + spread * 0.6).toFixed(2)),
    todayLow: Number((base.price - spread * 0.7).toFixed(2)),
    currentDate: new Date().toLocaleDateString('en-US'),
    currentTime: new Date().toLocaleTimeString('en-US'),
  };
};

const buildMockHistory = (metal: MetalId, range: ChartRange): MetalHistory => {
  const config = getMetalConfig(metal);
  const pointCount = range === '1D' ? 24 : range === '1W' ? 7 : 30;
  const intervalMs =
    range === '1D' ? 3_600_000 : 86_400_000;

  return {
    metal,
    range,
    points: Array.from({ length: pointCount }, (_, i) => ({
      timestamp: new Date(
        Date.now() - (pointCount - i) * intervalMs,
      ).toISOString(),
      price: Number(
        (config.basePrice * (1 + randomBetween(-0.01, 0.01) * i * 0.1)).toFixed(
          2,
        ),
      ),
    })),
  };
};

const mockFetch = async <T>(factory: () => T): Promise<T> => {
  await delay(randomBetween(400, 900));
  return factory();
};

// ---------------------------------------------------------------------------
// Live API — Minted Metal (https://mintedmetal.com/api/prices.json)
// Free LBMA spot prices, no API key, CORS-enabled
// ---------------------------------------------------------------------------

let cachedResponse: MintedMetalPricesResponse | null = null;
let cacheTimestamp = 0;
let inflightRequest: Promise<MintedMetalPricesResponse> | null = null;

const isCacheFresh = (): boolean =>
  cachedResponse !== null &&
  Date.now() - cacheTimestamp < API_CONFIG.cacheTtlMs;

const loadLivePrices = async (): Promise<MintedMetalPricesResponse> => {
  if (isCacheFresh() && cachedResponse) {
    return cachedResponse;
  }

  if (inflightRequest) {
    return inflightRequest;
  }

  const request = fetchMintedMetalPrices()
    .then(response => {
      cachedResponse = response;
      cacheTimestamp = Date.now();
      return response;
    })
    .finally(() => {
      inflightRequest = null;
    });

  inflightRequest = request;
  return request;
};

export const clearMetalPriceCache = (): void => {
  cachedResponse = null;
  cacheTimestamp = 0;
};

// ---------------------------------------------------------------------------
// Public service
// ---------------------------------------------------------------------------

export const metalPriceService = {
  getPrice: async (metal: MetalId): Promise<MetalPrice> => {
    if (API_CONFIG.useMockApi) {
      return mockFetch(() => buildMockMetalPrice(metal));
    }
    const response = await loadLivePrices();
    return mapResponseToMetalPrice(response, metal);
  },

  getDetails: async (metal: MetalId): Promise<MetalDetails> => {
    if (API_CONFIG.useMockApi) {
      return mockFetch(() => buildMockMetalDetails(metal));
    }
    const response = await loadLivePrices();
    return mapResponseToMetalDetails(response, metal);
  },

  getHistory: async (metal: MetalId, range: ChartRange): Promise<MetalHistory> => {
    if (API_CONFIG.useMockApi) {
      await delay(300);
      return buildMockHistory(metal, range);
    }
    const response = await loadLivePrices();
    const quote = response.metals[metal];
    if (!quote) {
      throw new Error(`Invalid data: missing ${metal} in API response`);
    }
    return mapQuoteToHistory(metal, quote, response.updatedAt, range);
  },

  /** Prefetch all metals in a single API call (used on app init) */
  prefetchAll: async (): Promise<void> => {
    if (API_CONFIG.useMockApi) {
      METALS.forEach(m => mockPriceCache.set(m.id, m.basePrice));
      return;
    }
    await loadLivePrices();
  },
};
