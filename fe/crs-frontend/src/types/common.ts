// path: crs-frontend/src/types/common.ts
// purpose: Cac type dung chung toan ung dung

export type LoadState = 'loading' | 'success' | 'empty' | 'error';

export interface PaginationParams {
  page?: number;
  size?: number;
  keyword?: string;
}

export interface BaseApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}
