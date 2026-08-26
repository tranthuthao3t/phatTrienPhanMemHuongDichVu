// path: crs-frontend/src/features/auth/services/authService.ts
// purpose: Cac ham API tuong tac voi auth-service qua API Gateway

import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import type { LoginRequest, AuthResponse, RegisterRequest } from '../../../types/auth';

export const authService = {
  login: async (data: LoginRequest) => {
    const res = await axiosClient.post<AuthResponse>(API_ENDPOINTS.AUTH_LOGIN, data);
    if (res.data?.token) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, res.data.token);
      localStorage.setItem(
        STORAGE_KEYS.USER_INFO,
        JSON.stringify({ username: res.data.username, role: res.data.role })
      );
    }
    return res.data;
  },

  register: (data: RegisterRequest) => {
    return axiosClient.post(API_ENDPOINTS.AUTH_REGISTER, data);
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_INFO);
  },

  getCurrentUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER_INFO);
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },
};

export default authService;
