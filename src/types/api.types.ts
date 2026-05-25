export interface ApiErrorPayload {
  message: string;
  code?: string;
  status?: number;
}

export type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: ApiErrorPayload };
