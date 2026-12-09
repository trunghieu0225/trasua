import type {
  AdminOrder,
  AdminUser,
  Complaint,
  Customer,
  NotificationItem,
  PostItem,
  Product,
  ReviewItem,
  StaffMember,
  StaffTask,
  Supplier,
  Topping,
  Voucher,
} from './types';

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const STORE_URL = import.meta.env.VITE_STORE_URL || 'http://localhost:3000';
export const ADMIN_TOKEN_KEY = 'teajoy_admin_token';
export const ADMIN_USER_KEY = 'teajoy_admin_user';

export function getAdminToken(): string {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export async function adminFetch<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  const token = getAdminToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE}${cleanPath}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
  }

  if (!res.ok) {
    throw new Error((data && data.message) || `Lỗi API (${res.status})`);
  }
  return data as T;
}

export const adminApi = {
  login: (username: string, password: string) =>
    adminFetch<{ success: boolean; user: AdminUser; token: string; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  me: () => adminFetch<{ success: boolean; user: AdminUser }>('/auth/me'),

  getSummary: () =>
    adminFetch<{
      success: boolean;
      data: {
        tong_doanh_thu: number;
        tong_don_hang: number;
        doanh_thu_thuc_te: number;
        don_hoan_thanh: number;
        don_da_huy: number;
        don_dang_xu_ly: number;
        tong_khach_hang: number;
        tong_nhan_vien: number;
        tong_san_pham: number;
        san_pham_sap_het: number;
      };
    }>('/reports/summary'),

  getRevenue: () =>
    adminFetch<{ success: boolean; data: { ngay: string; label: string; doanh_thu: number; so_don: number }[] }>(
      '/reports/revenue'
    ),

  getTopProducts: () =>
    adminFetch<{ success: boolean; data: { ten_san_pham: string; danh_muc: string; da_ban: number; tong_doanh_thu: number }[] }>(
      '/reports/top-products'
    ),

  getCategoriesReport: () =>
    adminFetch<{ success: boolean; data: { danh_muc: string; so_luong: number; tong_tien: number }[] }>(
      '/reports/categories'
    ),

  getOrders: (params?: { status?: string; search?: string }) => {
    const qs = new URLSearchParams();
    if (params?.status && params.status !== 'all') qs.set('status', params.status);
    if (params?.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return adminFetch<{ success: boolean; data: AdminOrder[] }>(`/orders${suffix}`);
  },

  createOrder: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean; orderId: string; totalAmount: number }>('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateOrderStatus: (orderId: string, status: string, paymentStatus?: string) =>
    adminFetch<{ success: boolean; message: string }>(`/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, paymentStatus }),
    }),

  deleteOrder: (orderId: string) =>
    adminFetch<{ success: boolean }>(`/orders/${encodeURIComponent(orderId)}`, { method: 'DELETE' }),

  getProducts: () => adminFetch<{ success: boolean; data: Product[] }>('/products'),
  createProduct: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean; data: Product }>('/products', { method: 'POST', body: JSON.stringify(payload) }),
  updateProduct: (id: string, payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean; data: Product }>(`/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteProduct: (id: string) =>
    adminFetch<{ success: boolean }>(`/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  getToppings: () => adminFetch<{ success: boolean; data: Topping[] }>('/toppings'),
  createTopping: (payload: { name: string; price: number; inStock?: boolean }) =>
    adminFetch<{ success: boolean; data: Topping }>('/toppings', { method: 'POST', body: JSON.stringify(payload) }),
  updateTopping: (id: string, payload: { name: string; price: number; inStock: boolean }) =>
    adminFetch<{ success: boolean }>(`/toppings/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteTopping: (id: string) =>
    adminFetch<{ success: boolean }>(`/toppings/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  getCustomers: (search?: string) =>
    adminFetch<{ success: boolean; data: Customer[] }>(
      `/customers${search ? `?search=${encodeURIComponent(search)}` : ''}`
    ),
  toggleCustomerLock: (id: number) =>
    adminFetch<{ success: boolean; status: string }>(`/customers/${id}/toggle-lock`, { method: 'PUT' }),

  getComplaints: () => adminFetch<{ success: boolean; data: Complaint[] }>('/complaints'),
  resolveComplaint: (id: string, responseText: string) =>
    adminFetch<{ success: boolean; data: Complaint }>(`/complaints/${encodeURIComponent(id)}/resolve`, {
      method: 'PUT',
      body: JSON.stringify({ responseText }),
    }),

  getStaff: () => adminFetch<{ success: boolean; data: StaffMember[] }>('/staff'),
  createStaff: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean }>('/staff', { method: 'POST', body: JSON.stringify(payload) }),
  toggleStaffStatus: (id: number) =>
    adminFetch<{ success: boolean }>(`/staff/${id}/toggle-status`, { method: 'PUT' }),
  deleteStaff: (id: number) =>
    adminFetch<{ success: boolean }>(`/staff/${id}`, { method: 'DELETE' }),

  getTasks: () =>
    adminFetch<{
      success: boolean;
      stats: { total: number; completed: number; inProgress: number; pending: number };
      data: StaffTask[];
    }>('/tasks'),
  createTask: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean; data: StaffTask }>('/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  updateTaskStatus: (id: string, status: string) =>
    adminFetch<{ success: boolean; data: StaffTask }>(`/tasks/${encodeURIComponent(id)}/status`, {
      method: 'PUT',
      body: JSON.stringify({ title: '', status }),
    }),
  deleteTask: (id: string) =>
    adminFetch<{ success: boolean }>(`/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  getSuppliers: () => adminFetch<{ success: boolean; data: Supplier[] }>('/suppliers'),
  createSupplier: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean }>('/suppliers', { method: 'POST', body: JSON.stringify(payload) }),
  deleteSupplier: (id: number) =>
    adminFetch<{ success: boolean }>(`/suppliers/${id}`, { method: 'DELETE' }),

  getVouchers: () => adminFetch<{ success: boolean; data: Voucher[] }>('/vouchers'),
  createVoucher: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean }>('/vouchers', { method: 'POST', body: JSON.stringify(payload) }),
  deleteVoucher: (id: number | string) =>
    adminFetch<{ success: boolean }>(`/vouchers/${id}`, { method: 'DELETE' }),

  getPosts: () => adminFetch<{ success: boolean; data: PostItem[] }>('/posts'),
  createPost: (payload: Record<string, unknown>) =>
    adminFetch<{ success: boolean }>('/posts', { method: 'POST', body: JSON.stringify(payload) }),
  deletePost: (id: number) =>
    adminFetch<{ success: boolean }>(`/posts/${id}`, { method: 'DELETE' }),

  getReviews: () => adminFetch<{ success: boolean; data: ReviewItem[] }>('/reviews'),
  replyReview: (id: number, reply: string) =>
    adminFetch<{ success: boolean }>(`/reviews/${id}/reply`, { method: 'PUT', body: JSON.stringify({ reply }) }),
  toggleReviewVisibility: (id: number) =>
    adminFetch<{ success: boolean }>(`/reviews/${id}/toggle-visibility`, { method: 'PUT' }),
  deleteReview: (id: number) =>
    adminFetch<{ success: boolean }>(`/reviews/${id}`, { method: 'DELETE' }),

  getNotifications: () =>
    adminFetch<{ success: boolean; unreadCount: number; data: NotificationItem[] }>('/notifications'),
  markNotificationRead: (id: string) =>
    adminFetch<{ success: boolean }>(`/notifications/${encodeURIComponent(id)}/read`, { method: 'PUT' }),
};
