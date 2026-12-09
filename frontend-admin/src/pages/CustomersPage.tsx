import { useCallback, useEffect, useState } from 'react';
import { adminApi } from '../lib/api';
import { formatDateTime, formatVnd } from '../lib/format';
import type { Complaint, Customer } from '../lib/types';

export function CustomersPage() {
  const [tab, setTab] = useState<'customers' | 'complaints'>('customers');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [search, setSearch] = useState('');
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const loadData = useCallback(async () => {
    const [cRes, kRes] = await Promise.all([
      adminApi.getCustomers(search).catch(() => ({ data: [] as Customer[] })),
      adminApi.getComplaints().catch(() => ({ data: [] as Complaint[] })),
    ]);
    setCustomers(cRes.data || []);
    setComplaints(kRes.data || []);
  }, [search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">👥 Khách Hàng CRM &amp; Khiếu Nại</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('customers')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'customers' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}
          >
            Khách hàng ({customers.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('complaints')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'complaints' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}
          >
            Khiếu nại ({complaints.length})
          </button>
        </div>
      </div>

      {tab === 'customers' ? (
        <div className="space-y-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm khách hàng theo tên hoặc SĐT..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm sm:w-80"
          />
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Khách hàng</th>
                  <th className="px-4 py-3">SĐT</th>
                  <th className="px-4 py-3">Hạng</th>
                  <th className="px-4 py-3">Điểm</th>
                  <th className="px-4 py-3">Chi tiêu</th>
                  <th className="px-4 py-3 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3 font-bold text-slate-900">{c.fullName}</td>
                    <td className="px-4 py-3 text-slate-600">{c.phone}</td>
                    <td className="px-4 py-3 text-xs font-bold uppercase text-amber-600">{c.tier}</td>
                    <td className="px-4 py-3 font-bold">{c.points}</td>
                    <td className="px-4 py-3 font-bold text-red-600">{formatVnd(c.totalSpent)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={async () => {
                          await adminApi.toggleCustomerLock(c.id);
                          await loadData();
                        }}
                        className={`rounded-lg px-3 py-1 text-xs font-bold ${
                          c.status === 'tam_khoa' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {c.status === 'tam_khoa' ? 'Đang khóa (Mở)' : 'Hoạt động (Khóa)'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((k) => (
            <div key={k.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-bold text-slate-900">
                  #{k.id} — {k.customerName} ({k.phone}) • Đơn #{k.orderId}
                </div>
                <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${k.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                  {k.status === 'resolved' ? 'Đã giải quyết' : 'Chờ xử lý'}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-700">{k.content}</p>
              <div className="mt-1 text-[11px] text-slate-400">{formatDateTime(k.createdAt)}</div>
              {k.status === 'resolved' ? (
                <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">
                  <strong>Phản hồi đã gửi:</strong> {k.response}
                </div>
              ) : (
                <div className="mt-3 flex gap-2">
                  <input
                    value={replyText[k.id] || ''}
                    onChange={(e) => setReplyText((prev) => ({ ...prev, [k.id]: e.target.value }))}
                    placeholder="Nhập phương án giải quyết cho khách..."
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      await adminApi.resolveComplaint(k.id, replyText[k.id] || 'Đã liên hệ xin lỗi và hỗ trợ khách.');
                      await loadData();
                    }}
                    className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white"
                  >
                    Xác nhận xử lý
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
