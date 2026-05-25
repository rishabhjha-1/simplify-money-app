import { getMetalConfig } from '../constants/metals';
import type {
  ChartRange,
  MarketStatus,
  MetalDetails,
  MetalHistory,
  MetalId,
  MetalPrice,
  PriceHistoryPoint,
} from '../types/metal.types';
import type {
  MintedMetalPricesResponse,
  MintedMetalQuote,
} from '../types/mintedMetal.types';

const SYMBOLS: Record<MetalId, string> = {
  gold: 'XAU',
  silver: 'XAG',
  platinum: 'XPT',
  palladium: 'XPD',
};

export const getMarketStatus = (): MarketStatus => {
  const now = new Date();
  const utcDay = now.getUTCDay();
  if (utcDay === 0 || utcDay === 6) return 'closed';

  const utcHour = now.getUTCHours();
  if (utcHour >= 7 && utcHour < 12) return 'pre_market';
  if (utcHour >= 12 && utcHour < 21) return 'open';
  if (utcHour >= 21 && utcHour < 24) return 'after_hours';
  return 'closed';
};

export const mapQuoteToMetalPrice = (
  metal: MetalId,
  quote: MintedMetalQuote,
  updatedAt: string,
): MetalPrice => {
  const config = getMetalConfig(metal);
  const changeAmount = Number((quote.price - quote.previousPrice).toFixed(2));
  const changePercent = Number(
    ((changeAmount / quote.previousPrice) * 100).toFixed(2),
  );

  return {
    metal,
    name: config.name,
    symbol: SYMBOLS[metal],
    currency: quote.currency,
    price: quote.price,
    changePercent,
    changeAmount,
    lastUpdated: updatedAt,
    marketStatus: getMarketStatus(),
  };
};

export const mapQuoteToMetalDetails = (
  metal: MetalId,
  quote: MintedMetalQuote,
  updatedAt: string,
): MetalDetails => {
  const base = mapQuoteToMetalPrice(metal, quote, updatedAt);
  const fixDate = new Date(quote.fixedAt);

  return {
    ...base,
    previousClose: quote.previousPrice,
    previousOpen: quote.previousPrice,
    todayHigh: Math.max(quote.price, quote.previousPrice),
    todayLow: Math.min(quote.price, quote.previousPrice),
    currentDate: fixDate.toLocaleDateString('en-US'),
    currentTime: fixDate.toLocaleTimeString('en-US'),
  };
};

const interpolateHistory = (
  start: Date,
  end: Date,
  startPrice: number,
  endPrice: number,
  pointCount: number,
): PriceHistoryPoint[] =>
  Array.from({ length: pointCount }, (_, i) => {
    const t = i / Math.max(pointCount - 1, 1);
    const timestamp = new Date(
      start.getTime() + t * (end.getTime() - start.getTime()),
    ).toISOString();
    const price = Number(
      (startPrice + (endPrice - startPrice) * t).toFixed(2),
    );
    return { timestamp, price };
  });

/** Builds chart points from LBMA previous → current fix (estimated for 1W/1M) */
export const mapQuoteToHistory = (
  metal: MetalId,
  quote: MintedMetalQuote,
  updatedAt: string,
  range: ChartRange,
): MetalHistory => {
  const end = new Date(updatedAt);
  const start = new Date(quote.fixedAt);
  const pointCount = range === '1D' ? 24 : range === '1W' ? 7 : 30;

  const rangeStart =
    range === '1D'
      ? new Date(end.getTime() - 24 * 3_600_000)
      : range === '1W'
        ? new Date(end.getTime() - 7 * 86_400_000)
        : new Date(end.getTime() - 30 * 86_400_000);

  const effectiveStart =
    start.getTime() < rangeStart.getTime() ? rangeStart : start;

  return {
    metal,
    range,
    points: interpolateHistory(
      effectiveStart,
      end,
      quote.previousPrice,
      quote.price,
      pointCount,
    ),
  };
};

export const mapResponseToMetalPrice = (
  response: MintedMetalPricesResponse,
  metal: MetalId,
): MetalPrice => {
  const quote = response.metals[metal];
  if (!quote) {
    throw new Error(`Invalid data: missing ${metal} in API response`);
  }
  return mapQuoteToMetalPrice(metal, quote, response.updatedAt);
};

export const mapResponseToMetalDetails = (
  response: MintedMetalPricesResponse,
  metal: MetalId,
): MetalDetails => {
  const quote = response.metals[metal];
  if (!quote) {
    throw new Error(`Invalid data: missing ${metal} in API response`);
  }
  return mapQuoteToMetalDetails(metal, quote, response.updatedAt);
};
