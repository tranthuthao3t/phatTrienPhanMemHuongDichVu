// path: crs-frontend/src/features/auth/services/authService.ts
// purpose: Cac ham API tuong tac voi auth-service qua API Gateway va quan ly auth localStorage

import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import type { LoginRequest, AuthResponse, RegisterRequest, User } from '../../../types/auth';

/**
 * Giai ma an toan payload cua JSON Web Token (JWT)
 */
export function decodeJwtPayload(token: string): Record<string, any> | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

/**
 * Luu dong bo tat ca cac bien va gia tri user info vao localStorage
 */
export function saveAuthStorage(userInfo: Record<string, any>, token?: string) {
  const serialized = JSON.stringify(userInfo);
  localStorage.setItem(STORAGE_KEYS.USER_INFO, serialized);
  localStorage.setItem('userInfo', serialized);
  localStorage.setItem('user_info', serialized);

  if (token) {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
    localStorage.setItem('crs_token', token);
  }
}

/**
 * Khoi tao auth storage khi ung dung chay: lay tat ca gia tri / bien user info luu vao localStorage
 */
export function initAuthStorage() {
  const token =
    localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) ||
    localStorage.getItem('crs_token');

  let rawUser =
    localStorage.getItem(STORAGE_KEYS.USER_INFO) ||
    localStorage.getItem('crs_user') ||
    localStorage.getItem('userInfo') ||
    localStorage.getItem('user_info');

  if (!token || !rawUser) {
    return;
  }

  let userInfo: Record<string, any> = {};
  try {
    userInfo = JSON.parse(rawUser);
  } catch {
    userInfo = {};
  }

  if (token) {
    const payload = decodeJwtPayload(token);
    if (payload) {
      userInfo = {
        ...payload,
        id: userInfo.id || userInfo.userId || payload.userId,
        userId: userInfo.userId || userInfo.id || payload.userId,
        username: userInfo.username || payload.sub || payload.username,
        role: userInfo.role || payload.role || 'STUDENT',
        ...userInfo,
      };
    }
  }

  saveAuthStorage(userInfo, token);
}

export const authService = {
  login: async (data: LoginRequest) => {
    const res = await axiosClient.post<AuthResponse>(API_ENDPOINTS.AUTH_LOGIN, data);
    if (res.data?.token) {
      const payload = decodeJwtPayload(res.data.token);
      const userInfo = {
        id: res.data.userId || payload?.userId,
        userId: res.data.userId || payload?.userId,
        username: res.data.username || payload?.sub || data.username,
        role: res.data.role || payload?.role || 'ADMIN',
        ...payload,
      };
      saveAuthStorage(userInfo, res.data.token);
    }
    return res.data;
  },

  register: (data: RegisterRequest) => {
    return axiosClient.post(API_ENDPOINTS.AUTH_REGISTER, data);
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem('crs_token');
    localStorage.removeItem(STORAGE_KEYS.USER_INFO);
    localStorage.removeItem('userInfo');
    localStorage.removeItem('user_info');
  },

  getCurrentUser: (): User | null => {
    const raw =
      localStorage.getItem(STORAGE_KEYS.USER_INFO) ||
      localStorage.getItem('userInfo') ||
      localStorage.getItem('user_info');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  isAuthenticated: () => {
    return !!(
      localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) ||
      localStorage.getItem('crs_token')
    );
  },
};

export default authService;

