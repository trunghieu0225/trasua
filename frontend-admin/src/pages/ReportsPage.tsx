import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api';
import { exportToCsv, formatDateTime, formatVnd } from '../lib/format';
import type { AdminOrder } from '../lib/types';

export function ReportsPage() {
  const [categories, setCategories] = useState<{ danh_muc: string; so_luong: number; tong_tien: number }[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);

  useEffect(() => {
    adminApi.getCategoriesReport().then((r) => setCategories(r.data || [])).catch(() => {});
    adminApi.getOrders().then((r) => setOrders(r.data || [])).catch(() => {});
  }, []);

  function handleExportCsv() {
    exportToCsv(
      `bao-cao-doanh-thu-dodo-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Mã đơn', 'Khách hàng', 'SĐT', 'Phương thức', 'Trạng thái', 'Tổng tiền', 'Ngày tạo'],
      orders.map((o) => [
        o.orderId,
        o.customerName,
        o.phone,
        o.paymentMethod,
        o.status,
        o.totalAmount,
        formatDateTime(o.createdAt),
      ])
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">📈 Báo Cáo Doanh Thu &amp; Xuất CSV</h1>
          <p className="text-sm text-slate-500">Thống kê doanh thu theo danh mục và xuất dữ liệu Excel/CSV</p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
        >
          📥 Xuất báo cáo CSV ({orders.length} đơn)
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Danh mục món</th>
              <th className="px-4 py-3">Số ly đã bán</th>
              <th className="px-4 py-3 text-right">Tổng doanh thu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((c) => (
              <tr key={c.danh_muc}>
                <td className="px-4 py-3 font-bold text-slate-900">{c.danh_muc}</td>
                <td className="px-4 py-3">{c.so_luong}</td>
                <td className="px-4 py-3 text-right font-extrabold text-red-600">{formatVnd(c.tong_tien)}</td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-400">
                  Chưa có dữ liệu bán hàng theo danh mục.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
