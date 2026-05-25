import { useQuery } from '@tanstack/react-query';
import { useCallback } from 'react';
import { metalApi } from '../api/metalApi';
import { API_CONFIG, getRefetchInterval } from '../constants/api';
import { queryKeys } from '../constants/queryKeys';
import { getMetalConfig } from '../constants/metals';
import { clearMetalPriceCache } from '../services/metalPriceService';
import type { ChartRange, MetalId } from '../types/metal.types';
import { getQueryErrorMessage } from './queryClient';

export const useMetalDetails = (metal: MetalId) => {
  const config = getMetalConfig(metal);

  const query = useQuery({
    queryKey: queryKeys.metalDetails(metal),
    queryFn: () => metalApi.fetchDetails(metal),
    refetchInterval: getRefetchInterval(),
    retry: API_CONFIG.retryCount,
  });

  const refetch = useCallback(async () => {
    clearMetalPriceCache();
    return query.refetch();
  }, [query]);

  return {
    ...query,
    refetch,
    metalName: config.name,
    errorMessage: query.error
      ? getQueryErrorMessage(query.error, `${config.name} details`)
      : undefined,
  };
};

export const useMetalHistory = (metal: MetalId, range: ChartRange) =>
  useQuery({
    queryKey: queryKeys.metalHistory(metal, range),
    queryFn: () => metalApi.fetchHistory(metal, range),
    staleTime: 60_000,
    retry: API_CONFIG.retryCount,
  });
