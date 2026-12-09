import React, { createContext, useCallback, useContext, useState } from 'react';
import { ADMIN_TOKEN_KEY, ADMIN_USER_KEY, adminApi } from '../lib/api';
import type { AdminUser } from '../lib/types';

interface AuthContextValue {
  user: AdminUser | null;
  token: string;
  isAdmin: boolean;
  isStaff: boolean;
  login: (username: string, password: string) => Promise<AdminUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readInitialAuth(): { user: AdminUser | null; token: string } {
  try {
    const token = localStorage.getItem(ADMIN_TOKEN_KEY) || '';
    const rawUser = localStorage.getItem(ADMIN_USER_KEY);
    const user = rawUser ? (JSON.parse(rawUser) as AdminUser) : null;
    if (token && user && (user.role === 'admin' || user.role === 'staff')) {
      return { user, token };
    }
  } catch {
    // Ignore parse errors
  }
  return { user: null, token: '' };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const initial = readInitialAuth();
  const [user, setUser] = useState<AdminUser | null>(initial.user);
  const [token, setToken] = useState<string>(initial.token);

  const login = useCallback(async (username: string, password: string) => {
    const res = await adminApi.login(username, password);
    if (res.user.role !== 'admin' && res.user.role !== 'staff') {
      throw new Error('Tài khoản khách hàng không có quyền truy cập trang Quản trị POS!');
    }
    localStorage.setItem(ADMIN_TOKEN_KEY, res.token);
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(res.user));
    setToken(res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
    setToken('');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAdmin: user?.role === 'admin',
        isStaff: user?.role === 'admin' || user?.role === 'staff',
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
