import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api';
import { formatVnd } from '../lib/format';

export function DashboardPage() {
  const [summary, setSummary] = useState<{
    tong_doanh_thu: number;
    tong_don_hang: number;
    doanh_thu_thuc_te: number;
    don_hoan_thanh: number;
    don_dang_xu_ly: number;
    tong_khach_hang: number;
    san_pham_sap_het: number;
  } | null>(null);
  const [revenue, setRevenue] = useState<{ ngay: string; label: string; doanh_thu: number; so_don: number }[]>([]);
  const [topProducts, setTopProducts] = useState<{ ten_san_pham: string; da_ban: number; tong_doanh_thu: number }[]>([]);

  useEffect(() => {
    adminApi.getSummary().then((r) => setSummary(r.data)).catch(() => {});
    adminApi.getRevenue().then((r) => setRevenue(r.data || [])).catch(() => {});
    adminApi.getTopProducts().then((r) => setTopProducts(r.data || [])).catch(() => {});
  }, []);

  const maxRev = Math.max(1, ...revenue.map((x) => x.doanh_thu));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">📊 Tổng Quan Hệ Thống POS</h1>
        <p className="text-sm text-slate-500">Số liệu thời gian thực từ ASP.NET Core 9 &amp; PostgreSQL</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold text-slate-500">Doanh thu thực tế (Hoàn thành)</div>
          <div className="mt-2 text-2xl font-extrabold text-red-600">
            {formatVnd(summary?.doanh_thu_thuc_te || 0)}
          </div>
          <div className="mt-1 text-xs text-slate-400">Tổng giá trị đơn: {formatVnd(summary?.tong_doanh_thu || 0)}</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold text-slate-500">Tổng số đơn hàng</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{summary?.tong_don_hang || 0}</div>
          <div className="mt-1 text-xs text-amber-600">Đang xử lý: {summary?.don_dang_xu_ly || 0}</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold text-slate-500">Khách hàng thành viên</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{summary?.tong_khach_hang || 0}</div>
          <div className="mt-1 text-xs text-emerald-600">Đơn hoàn thành: {summary?.don_hoan_thanh || 0}</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold text-slate-500">Cảnh báo tồn kho thấp (≤15)</div>
          <div className="mt-2 text-2xl font-extrabold text-amber-600">{summary?.san_pham_sap_het || 0}</div>
          <div className="mt-1 text-xs text-slate-400">Kiểm tra trong mục Sản phẩm</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Bar Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="text-base font-extrabold text-slate-900">Doanh thu 7 ngày gần nhất</h2>
          {revenue.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">Chưa có dữ liệu doanh thu trong 7 ngày qua.</div>
          ) : (
            <div className="mt-6 flex h-56 items-end gap-4 border-b border-slate-100 pb-2">
              {revenue.map((day) => {
                const heightPct = Math.max(8, Math.round((day.doanh_thu / maxRev) * 100));
                return (
                  <div key={day.ngay} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-600">{formatVnd(day.doanh_thu)}</span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full max-w-12 rounded-t-xl bg-gradient-to-t from-red-600 to-amber-400"
                    />
                    <span className="text-[11px] font-semibold text-slate-500">{day.ngay.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Top Products */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-900">Top 5 món bán chạy</h2>
          <div className="mt-4 space-y-3">
            {topProducts.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">Chưa có dữ liệu bán hàng.</div>
            ) : (
              topProducts.map((item, idx) => (
                <div key={item.ten_san_pham} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs">
                  <div>
                    <div className="font-bold text-slate-900">
                      #{idx + 1} {item.ten_san_pham}
                    </div>
                    <div className="text-slate-500">Đã bán: {item.da_ban} ly</div>
                  </div>
                  <div className="font-extrabold text-red-600">{formatVnd(item.tong_doanh_thu)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
