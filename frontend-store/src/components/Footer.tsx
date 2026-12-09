import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-amber-100 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-xl font-extrabold text-white">
            <span className="text-red-500">ĐÔ</span> ĐÔ MILK TEA
          </div>
          <p className="mt-3 text-sm leading-relaxed text-stone-400">
            Tiên phong Trà Sữa Mochi Kéo Dài &amp; Tiramisu Ovaltine đồng giá sinh viên.
            Nguyên liệu trà Ô Long Bảo Lộc &amp; sữa tươi thanh trùng DalatMilk chuẩn vị.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Liên kết nhanh
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/menu" className="hover:text-amber-400">Thực đơn đồ uống</Link></li>
            <li><Link href="/cart" className="hover:text-amber-400">Giỏ hàng của bạn</Link></li>
            <li><Link href="/order-tracking" className="hover:text-amber-400">Tra cứu đơn hàng &amp; Khiếu nại</Link></li>
            <li><Link href="/profile" className="hover:text-amber-400">Hội viên &amp; Tích điểm</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Hỗ trợ đặt hàng
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-stone-400">
            <li>📞 Hotline: 1900 8868 (07:30 - 22:30)</li>
            <li>🛵 Giao nhanh nội thành trong 30 phút</li>
            <li>🏦 Hỗ trợ COD &amp; Quét mã VietQR tự động</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">
        © 2026 Trà Sữa ĐÔ ĐÔ (TeaJoy Store) — Next.js Storefront + ASP.NET Core 9 + PostgreSQL
      </div>
    </footer>
  );
}
