import type { AxiosError } from 'axios';
import type { ApiErrorPayload } from '../types/api.types';

export type AppErrorType =
  | 'network'
  | 'timeout'
  | 'empty_response'
  | 'invalid_data'
  | 'api_failure'
  | 'unknown';

export interface AppError {
  type: AppErrorType;
  message: string;
  retryable: boolean;
}

const isAxiosError = (error: unknown): error is AxiosError =>
  typeof error === 'object' &&
  error !== null &&
  'isAxiosError' in error &&
  (error as AxiosError).isAxiosError === true;

export const classifyError = (error: unknown, context?: string): AppError => {
  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      return {
        type: 'timeout',
        message: context
          ? `Request timed out while fetching ${context}`
          : 'Request timed out. Please try again.',
        retryable: true,
      };
    }

    if (!error.response) {
      return {
        type: 'network',
        message: context
          ? `No internet connection. Unable to fetch ${context}.`
          : 'No internet connection. Check your network and try again.',
        retryable: true,
      };
    }

    const status = error.response.status;
    return {
      type: 'api_failure',
      message: context
        ? `Failed to fetch ${context} (Error ${status})`
        : `API request failed with status ${status}`,
      retryable: status >= 500 || status === 429,
    };
  }

  if (error instanceof Error) {
    if (error.message.includes('Empty')) {
      return { type: 'empty_response', message: error.message, retryable: true };
    }
    if (error.message.includes('Invalid')) {
      return { type: 'invalid_data', message: error.message, retryable: true };
    }
    return {
      type: 'unknown',
      message: context ? `Failed to fetch ${context}` : error.message,
      retryable: true,
    };
  }

  return {
    type: 'unknown',
    message: context ? `Failed to fetch ${context}` : 'Something went wrong',
    retryable: true,
  };
};

export const toApiErrorPayload = (error: unknown): ApiErrorPayload => {
  const appError = classifyError(error);
  return { message: appError.message, code: appError.type };
};

export const validatePriceData = (price: unknown): price is number =>
  typeof price === 'number' && Number.isFinite(price) && price > 0;
