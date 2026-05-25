import axios from 'axios';
import { API_CONFIG } from '../constants/api';
import { METAL_IDS } from '../constants/metals';
import type { MintedMetalPricesResponse } from '../types/mintedMetal.types';
import { validatePriceData } from '../utils/errorUtils';

export const fetchMintedMetalPrices = async (): Promise<MintedMetalPricesResponse> => {
  const { data } = await axios.get<MintedMetalPricesResponse>(
    API_CONFIG.mintedMetalUrl,
    {
      timeout: API_CONFIG.timeout,
      headers: { Accept: 'application/json' },
    },
  );

  if (!data?.metals || typeof data.updatedAt !== 'string') {
    throw new Error('Empty response from metals price API');
  }

  for (const metal of METAL_IDS) {
    const quote = data.metals[metal];
    if (!quote) {
      throw new Error(`Invalid data: missing ${metal} in API response`);
    }
    if (!validatePriceData(quote.price)) {
      throw new Error(`Invalid data: invalid price for ${metal}`);
    }
    if (!validatePriceData(quote.previousPrice)) {
      throw new Error(`Invalid data: invalid previous price for ${metal}`);
    }
  }

  return data;
};

