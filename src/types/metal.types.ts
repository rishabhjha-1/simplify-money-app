export type MetalId = 'gold' | 'silver' | 'platinum' | 'palladium';

export type MarketStatus = 'open' | 'closed' | 'pre_market' | 'after_hours';

export type ChartRange = '1D' | '1W' | '1M';

export interface MetalPrice {
  metal: MetalId;
  name: string;
  symbol: string;
  currency: string;
  price: number;
  changePercent: number;
  changeAmount: number;
  lastUpdated: string;
  marketStatus: MarketStatus;
}

export interface MetalDetails extends MetalPrice {
  previousClose: number;
  previousOpen: number;
  todayHigh: number;
  todayLow: number;
  currentDate: string;
  currentTime: string;
}

export interface PriceHistoryPoint {
  timestamp: string;
  price: number;
}

export interface MetalHistory {
  metal: MetalId;
  range: ChartRange;
  points: PriceHistoryPoint[];
}

export interface MetalsApiSpotResponse {
  metal: string;
  currency: string;
  price: number;
  timestamp: string;
}
