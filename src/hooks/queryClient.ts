import { QueryClient } from '@tanstack/react-query';
import { API_CONFIG, getRefetchInterval } from '../constants/api';
import { classifyError } from '../utils/errorUtils';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: API_CONFIG.retryCount,
      refetchInterval: getRefetchInterval(),
      staleTime: API_CONFIG.useMockApi ? 10_000 : API_CONFIG.cacheTtlMs,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
  },
});

export const getQueryErrorMessage = (error: unknown, metalName: string): string =>
  classifyError(error, metalName).message;
