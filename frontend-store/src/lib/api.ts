import type { ChatMessage, Order, Product, Review, Topping, User } from "./types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const TOKEN_KEY = "teajoy_store_token";

export function getStoredToken(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${API_BASE}${cleanPath}`;

  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const token = getStoredToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url, {
    ...options,
    headers,
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data && data.message) || `Yêu cầu thất bại (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}

export const storeApi = {
  getProducts: (params?: { category?: string; search?: string }) => {
    const qs = new URLSearchParams();
    if (params?.category && params.category !== "all") qs.set("category", params.category);
    if (params?.search) qs.set("search", params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return apiFetch<{ success: boolean; data: Product[] }>(`/products${suffix}`);
  },

  getProductById: (id: string) =>
    apiFetch<{ success: boolean; data: Product }>(`/products/${encodeURIComponent(id)}`),

  getToppings: () =>
    apiFetch<{ success: boolean; data: Topping[] }>("/toppings"),

  getProductReviews: (productId: string) =>
    apiFetch<{ success: boolean; data: Review[] }>(`/reviews/product/${encodeURIComponent(productId)}`),

  createReview: (payload: { sanPhamId?: number; productId?: string; khachHangId?: number; hoTen?: string; soSao: number; noiDung: string }) =>
    apiFetch<{ success: boolean; message: string }>("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  applyVoucher: (code: string, totalAmount: number) =>
    apiFetch<{ success: boolean; message: string; discountAmount: number; voucher: { code: string; discountAmount: number; description?: string } }>(
      "/vouchers/apply",
      {
        method: "POST",
        body: JSON.stringify({ code, totalAmount }),
      }
    ),

  createOrder: (payload: Record<string, unknown>) =>
    apiFetch<{ success: boolean; orderId: string; totalAmount: number; message: string }>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getOrderByKey: (key: string) =>
    apiFetch<{ success: boolean; data: Order }>(`/orders/${encodeURIComponent(key)}`),

  getOrdersByPhone: (phone: string) =>
    apiFetch<{ success: boolean; data: Order[] }>(`/orders/customer/${encodeURIComponent(phone)}`),

  cancelOrder: (orderId: string) =>
    apiFetch<{ success: boolean; message: string }>(`/orders/${encodeURIComponent(orderId)}/status`, {
      method: "PUT",
      body: JSON.stringify({ status: "cancelled" }),
    }),

  notifyTransfer: (payload: Record<string, unknown>) =>
    apiFetch<{ success: boolean; message: string }>("/notifications/transfer", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  createComplaint: (payload: { orderId?: string; customerName?: string; phone?: string; category?: string; content: string }) =>
    apiFetch<{ success: boolean; message: string }>("/complaints", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getMessages: (sessionId: string) =>
    apiFetch<{ success: boolean; data: ChatMessage[] }>(`/messages?sessionId=${encodeURIComponent(sessionId)}`),

  sendMessage: (payload: { sessionId: string; sender: string; senderName: string; message: string }) =>
    apiFetch<{ success: boolean; data: ChatMessage; autoReply?: ChatMessage }>("/messages", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (username: string, password: string) =>
    apiFetch<{ success: boolean; user: User; token: string; message: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  register: (payload: { username: string; password: string; fullName: string; phone: string; email?: string }) =>
    apiFetch<{ success: boolean; user: User; token: string; message: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  me: () => apiFetch<{ success: boolean; user: User }>("/auth/me"),

  changePassword: (oldPassword: string, newPassword: string) =>
    apiFetch<{ success: boolean; message: string }>("/auth/change-password", {
      method: "PUT",
      body: JSON.stringify({ oldPassword, newPassword }),
    }),
};
