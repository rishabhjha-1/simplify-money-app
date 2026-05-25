import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { queryKeys } from '../constants/queryKeys';
import { METAL_IDS } from '../constants/metals';
import { clearMetalPriceCache } from '../services/metalPriceService';
import type { MetalId } from '../types/metal.types';

export const useRefreshPrices = () => {
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshMetal = useCallback(
    async (metal: MetalId, bustCache = false) => {
      if (bustCache) clearMetalPriceCache();
      await queryClient.invalidateQueries({ queryKey: queryKeys.metalPrice(metal) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.metalDetails(metal) });
    },
    [queryClient],
  );

  const refreshAll = useCallback(async () => {
    setIsRefreshing(true);
    try {
      clearMetalPriceCache();
      await Promise.all(
        METAL_IDS.map(metal => refreshMetal(metal)),
      );
    } finally {
      setIsRefreshing(false);
    }
  }, [refreshMetal]);

  return { refreshMetal, refreshAll, isRefreshing };
};
