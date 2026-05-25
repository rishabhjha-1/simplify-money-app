export const API_CONFIG = {
  timeout: 15_000,
  /** Minted Metal recommends polling at most every 15 minutes */
  refetchInterval: 900_000,
  /** Faster interval when using local mock data */
  mockRefetchInterval: 30_000,
  retryCount: 2,
  useMockApi: false,
  /** Free, open LBMA spot prices — no API key (CC BY 4.0, attribution required) */
  mintedMetalUrl: 'https://mintedmetal.com/api/prices.json',
  /** In-memory cache TTL aligned with provider guidance */
  cacheTtlMs: 900_000,
  attribution: 'Prices via Minted Metal (mintedmetal.com) — LBMA benchmarks',
} as const;

export const getRefetchInterval = (): number =>
  API_CONFIG.useMockApi
    ? API_CONFIG.mockRefetchInterval
    : API_CONFIG.refetchInterval;
