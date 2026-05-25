import axios from 'axios';
import { API_CONFIG } from '../constants/api';

/**
 * Generic HTTP client for future authenticated providers (e.g. metals-api.com).
 * Live spot prices use {@link fetchMintedMetalPrices} in mintedMetalApi.ts.
 */
export const apiClient = axios.create({
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  response => response,
  error => Promise.reject(error),
);
