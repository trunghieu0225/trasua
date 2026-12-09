export interface Product {
  id: string;
  dbId?: number;
  sku?: string;
  category: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  image: string;
  stockQty: number;
  soldQty?: number;
  sold: number;
  rating: number;
  inStock: boolean;
}

export interface Topping {
  id: string;
  dbId?: number;
  name: string;
  price: number;
  image?: string;
  inStock: boolean;
}

export interface CartItem {
  itemKey: string;
  productId: string;
  name: string;
  image: string;
  size: "M" | "L";
  sugar: string;
  ice: string;
  toppings: string[];
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface OrderItem {
  name: string;
  size: string;
  sugar: string;
  ice: string;
  toppings: string[];
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  orderId: string;
  dbId?: number;
  customerName: string;
  phone: string;
  address: string;
  note?: string;
  itemsTotal: number;
  shippingFee: number;
  discount: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "preparing" | "shipping" | "completed" | "cancelled" | string;
  paymentMethod: "cod" | "vietqr" | string;
  paymentStatus: "pending" | "paid" | string;
  createdAt: string;
  items: OrderItem[];
}

export interface User {
  id: string;
  dbId?: number;
  customerId?: number | null;
  username: string;
  fullName: string;
  role: "admin" | "staff" | "customer";
  position?: string;
  email: string;
  phone: string;
  points: number;
  tier: string;
}

export interface Voucher {
  id: number;
  ma_voucher?: string;
  code?: string;
  loai_giam?: string;
  gia_tri_giam?: number;
  giam_toi_da?: number | null;
  don_hang_toi_thieu?: number;
  mo_ta?: string;
  discountAmount?: number;
  description?: string;
}

export interface Review {
  id: number;
  ho_ten: string;
  ten_san_pham?: string;
  so_sao: number;
  noi_dung: string;
  phan_hoi_admin?: string | null;
  ngay_tao: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  sender: "customer" | "staff" | "bot";
  senderName: string;
  message: string;
  createdAt: string;
}
