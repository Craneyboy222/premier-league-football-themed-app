/* API types */

/**
 * Generic API response structure.
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export type ApiError = {
  error: string;
  errorCode: number;
};