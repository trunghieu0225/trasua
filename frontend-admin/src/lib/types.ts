export interface AdminUser {
  id: string;
  dbId?: number;
  username: string;
  fullName: string;
  role: 'admin' | 'staff' | 'customer';
  position?: string;
  email?: string;
  phone?: string;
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

export interface AdminOrder {
  id: string;
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  note?: string;
  itemsTotal: number;
  shippingFee: number;
  discount: number;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  items: OrderItem[];
}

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

export interface Customer {
  id: number;
  tai_khoan_id: number;
  fullName: string;
  username: string;
  phone: string;
  email: string;
  address: string;
  points: number;
  tier: string;
  totalSpent: number;
  orderCount: number;
  status: string;
}

export interface Complaint {
  id: string;
  orderId: string;
  customerName: string;
  phone: string;
  category: string;
  content: string;
  status: 'pending' | 'resolved' | string;
  response: string;
  createdAt: string;
}

export interface StaffMember {
  id: number;
  ma_nhan_vien: string;
  ho_ten: string;
  chuc_vu: string;
  luong_co_ban: number;
  trang_thai_lam_viec: string;
  ten_dang_nhap: string;
  email: string;
  so_dien_thoai: string;
  vai_tro: string;
  trang_thai_tai_khoan: string;
}

export interface StaffTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  staffName: string;
  priority: string;
  shift: string;
  deadline: string;
  status: 'chua_lam' | 'dang_lam' | 'hoan_thanh' | string;
  createdAt: string;
}

export interface Supplier {
  id: number;
  maNcc?: string;
  ma_ncc?: string;
  tenNhaCungCap?: string;
  ten_nha_cung_cap?: string;
  nguoiDaiDien?: string;
  nguoi_dai_dien?: string;
  soDienThoai?: string;
  so_dien_thoai?: string;
  email?: string;
  diaChi?: string;
  dia_chi?: string;
  danhMucNguyenLieu?: string;
  danh_muc_nguyen_lieu?: string;
  trangThai?: string;
}

export interface Voucher {
  id: number;
  maVoucher?: string;
  ma_voucher?: string;
  loaiGiam?: string;
  loai_giam?: string;
  giaTriGiam?: number;
  gia_tri_giam?: number;
  donHangToiThieu?: number;
  don_hang_toi_thieu?: number;
  soLuongPhatHanh?: number;
  soLuongDaDung?: number;
  moTa?: string;
  mo_ta?: string;
  trangThai?: boolean;
}

export interface PostItem {
  id: number;
  tieuDe?: string;
  tieu_de?: string;
  tomTat?: string;
  tom_tat?: string;
  noiDung?: string;
  noi_dung?: string;
  loaiBaiViet?: string;
  trangThai?: string;
  ngayDang?: string;
}

export interface ReviewItem {
  id: number;
  ho_ten: string;
  ten_san_pham: string;
  so_sao: number;
  noi_dung: string;
  phan_hoi_admin?: string | null;
  trang_thai_hien_thi: boolean;
  ngay_tao: string;
}

export interface NotificationItem {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  amount: number;
  note: string;
  status: 'unread' | 'read' | string;
  createdAt: string;
}
