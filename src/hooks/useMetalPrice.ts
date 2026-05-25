import { useQuery } from '@tanstack/react-query';
import { useCallback } from 'react';
import { metalApi } from '../api/metalApi';
import { API_CONFIG, getRefetchInterval } from '../constants/api';
import { queryKeys } from '../constants/queryKeys';
import { getMetalConfig } from '../constants/metals';
import { clearMetalPriceCache } from '../services/metalPriceService';
import type { MetalId } from '../types/metal.types';
import { getQueryErrorMessage } from './queryClient';

export const useMetalPrice = (metal: MetalId) => {
  const config = getMetalConfig(metal);

  const query = useQuery({
    queryKey: queryKeys.metalPrice(metal),
    queryFn: () => metalApi.fetchPrice(metal),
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
      ? getQueryErrorMessage(query.error, `${config.name} prices`)
      : undefined,
  };
};
