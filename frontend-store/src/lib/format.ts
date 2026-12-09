export function formatVnd(amount: number): string {
  return `${Math.round(amount || 0).toLocaleString("vi-VN")} ₫`;
}

export function formatDateTime(iso?: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("vi-VN");
  } catch {
    return iso;
  }
}

export function normalizeImgPath(img?: string): string {
  if (!img) return "/images/products/tra-sua-dodo-truyen-thong.jpg";
  if (img.startsWith("http") || img.startsWith("/")) return img;
  return `/${img}`;
}

export const CATEGORIES = [
  { id: "all", name: "Tất cả món", icon: "🧋" },
  { id: "mochi", name: "Mochi Kéo Dài", icon: "🍡" },
  { id: "mochi-lanh", name: "Mochi Nếp Lạnh", icon: "❄️" },
  { id: "tiramisu", name: "Tiramisu Ovaltine", icon: "🍫" },
  { id: "cookies", name: "Cookies Giòn Tan", icon: "🍪" },
  { id: "tra-sua", name: "Trà Sữa Truyền Thống", icon: "🥛" },
  { id: "matcha-special", name: "Matcha Đặc Biệt", icon: "🍵" },
  { id: "tra-trai-cay", name: "Trà Hoa Quả", icon: "🍊" },
];

export const ORDER_STATUS_MAP: Record<string, { label: string; color: string }> = {
  pending: { label: "Chờ xác nhận", color: "bg-amber-100 text-amber-800 border-amber-200" },
  confirmed: { label: "Đã xác nhận", color: "bg-sky-100 text-sky-800 border-sky-200" },
  preparing: { label: "Đang pha chế", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  shipping: { label: "Đang giao hàng", color: "bg-purple-100 text-purple-800 border-purple-200" },
  completed: { label: "Hoàn thành", color: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  cancelled: { label: "Đã hủy", color: "bg-rose-100 text-rose-800 border-rose-200" },
};

export const TIER_LABELS: Record<string, string> = {
  dong: "Thành viên Đồng",
  bac: "Thành viên Bạc",
  vang: "Thành viên Vàng",
  kim_cuong: "Thành viên Kim Cương",
};
