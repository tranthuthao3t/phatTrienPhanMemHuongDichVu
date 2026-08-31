// path: crs-frontend/src/context/AuthContext.tsx
// purpose: quan ly trang thai dang nhap toan cuc, ghi/doc token dung key 'crs_token'
// da thong nhat tu Buoi 7 - axiosClient KHONG can sua lai
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { LoginResponse } from '../types/auth';

export interface AuthUser {
  id: number;
  userId?: number;
  username: string;
  role: 'ADMIN' | 'STUDENT';
}

export interface AuthContextValue {
  user: AuthUser | null;
  login: (data: LoginResponse) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const TOKEN_KEY = 'crs_token';
const USER_KEY = 'crs_user';

function parseTokenPayload(token: string): Record<string, any> | null {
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
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY);
      const savedToken = localStorage.getItem(TOKEN_KEY) || localStorage.getItem('crs_access_token');
      if (savedUser && savedToken) {
        const parsed = JSON.parse(savedUser);
        const tokenPayload = parseTokenPayload(savedToken);
        const resolvedId = parsed.id || parsed.userId || tokenPayload?.userId || tokenPayload?.id;
        return { ...parsed, id: resolvedId, userId: resolvedId };
      }
    } catch {
      return null;
    }
    return null;
  });

  // Khoi phuc phien dang nhap khi F5 trang (doc lai tu localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    const savedToken = localStorage.getItem(TOKEN_KEY) || localStorage.getItem('crs_access_token');
    if (savedUser && savedToken) {
      try {
        const parsed = JSON.parse(savedUser);
        const tokenPayload = parseTokenPayload(savedToken);
        const resolvedId = parsed.id || parsed.userId || tokenPayload?.userId || tokenPayload?.id;
        setUser({ ...parsed, id: resolvedId, userId: resolvedId });
      } catch {
        setUser(null);
      }
    }
  }, []);

  const login = (data: LoginResponse) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    const tokenPayload = parseTokenPayload(data.token);
    const resolvedId = data.userId || tokenPayload?.userId || tokenPayload?.id;
    const authUser: AuthUser = {
      id: resolvedId,
      userId: resolvedId,
      username: data.username || tokenPayload?.sub || '',
      role: data.role || tokenPayload?.role || 'STUDENT',
    };
    localStorage.setItem(USER_KEY, JSON.stringify(authUser));
    localStorage.setItem('crs_access_token', data.token);
    localStorage.setItem('userInfo', JSON.stringify(authUser));
    setUser(authUser);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('crs_access_token');
    localStorage.removeItem('userInfo');
    localStorage.removeItem('user_info');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth phai duoc dung ben trong AuthProvider');
  return ctx;
}