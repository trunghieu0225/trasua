"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { storeApi, TOKEN_KEY } from "@/lib/api";
import type { CartItem, User } from "@/lib/types";

const CART_KEY = "teajoy_store_cart";
const USER_KEY = "teajoy_store_user";

interface StoreContextValue {
  cart: CartItem[];
  user: User | null;
  token: string;
  hydrated: boolean;
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, "itemKey" | "subtotal">) => void;
  updateCartQty: (itemKey: string, delta: number) => void;
  removeCartItem: (itemKey: string) => void;
  clearCart: () => void;
  login: (username: string, password: string) => Promise<User>;
  register: (payload: { username: string; password: string; fullName: string; phone: string; email?: string }) => Promise<User>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedToken = localStorage.getItem(TOKEN_KEY) || "";
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedToken) setToken(savedToken);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistCart = useCallback((nextCart: CartItem[]) => {
    setCart(nextCart);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    } catch {}
  }, []);

  const persistAuth = useCallback((nextUser: User | null, nextToken: string) => {
    setUser(nextUser);
    setToken(nextToken);
    try {
      if (nextToken && nextUser) {
        localStorage.setItem(TOKEN_KEY, nextToken);
        localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      }
    } catch {}
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "itemKey" | "subtotal">) => {
      const sortedToppings = [...(item.toppings || [])].sort();
      const itemKey = `${item.productId}_${item.size}_${item.sugar}_${item.ice}_${sortedToppings.join(",")}`;
      const existing = cart.find((c) => c.itemKey === itemKey);

      if (existing) {
        const next = cart.map((c) =>
          c.itemKey === itemKey
            ? {
                ...c,
                quantity: c.quantity + item.quantity,
                subtotal: (c.quantity + item.quantity) * c.unitPrice,
              }
            : c
        );
        persistCart(next);
      } else {
        const newItem: CartItem = {
          ...item,
          toppings: sortedToppings,
          itemKey,
          subtotal: item.unitPrice * item.quantity,
        };
        persistCart([...cart, newItem]);
      }
    },
    [cart, persistCart]
  );

  const updateCartQty = useCallback(
    (itemKey: string, delta: number) => {
      const next = cart
        .map((c) => {
          if (c.itemKey !== itemKey) return c;
          const q = c.quantity + delta;
          return q <= 0 ? null : { ...c, quantity: q, subtotal: q * c.unitPrice };
        })
        .filter((x): x is CartItem => x !== null);
      persistCart(next);
    },
    [cart, persistCart]
  );

  const removeCartItem = useCallback(
    (itemKey: string) => {
      persistCart(cart.filter((c) => c.itemKey !== itemKey));
    },
    [cart, persistCart]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  const login = useCallback(
    async (username: string, password: string) => {
      const res = await storeApi.login(username, password);
      persistAuth(res.user, res.token);
      return res.user;
    },
    [persistAuth]
  );

  const register = useCallback(
    async (payload: { username: string; password: string; fullName: string; phone: string; email?: string }) => {
      const res = await storeApi.register(payload);
      persistAuth(res.user, res.token);
      return res.user;
    },
    [persistAuth]
  );

  const logout = useCallback(() => {
    persistAuth(null, "");
  }, [persistAuth]);

  const refreshProfile = useCallback(async () => {
    if (!token) return;
    try {
      const res = await storeApi.me();
      if (res.user) {
        persistAuth(res.user, token);
      }
    } catch {
      // Keep current session if offline
    }
  }, [token, persistAuth]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.subtotal, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        user,
        token,
        hydrated,
        cartCount,
        cartTotal,
        addToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
        login,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
