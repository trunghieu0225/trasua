import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { adminApi } from '../lib/api';
import { formatDateTime, formatVnd, ORDER_STATUS_MAP } from '../lib/format';
import type { AdminOrder, Product } from '../lib/types';

export function OrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showPosModal, setShowPosModal] = useState(false);

  const [posName, setPosName] = useState('Khách Tại Quầy');
  const [posPhone, setPosPhone] = useState('0901234567');
  const [posSku, setPosSku] = useState('TS-01');
  const [posQty, setPosQty] = useState(1);
  const [posSize, setPosSize] = useState<'M' | 'L'>('M');

  const loadOrders = useCallback(async () => {
    try {
      const res = await adminApi.getOrders({ status: statusFilter, search });
      setOrders(res.data || []);
    } catch {
      setOrders([]);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  useEffect(() => {
    adminApi.getProducts().then((r) => setProducts(r.data || [])).catch(() => {});
  }, []);

  async function handleStatusChange(orderId: string, nextStatus: string) {
    await adminApi.updateOrderStatus(orderId, nextStatus, nextStatus === 'completed' ? 'paid' : undefined);
    await loadOrders();
  }

  function handlePrintPos80mm(order: AdminOrder) {
    const win = window.open('', '_blank', 'width=360,height=600');
    if (!win) return;
    const rowsHtml = order.items
      .map(
        (it) => `
      <tr>
        <td>${it.name} (${it.size})<br/><small>${it.sugar}đ/${it.ice}đá ${it.toppings.join(', ')}</small></td>
        <td style="text-align:center">${it.quantity}</td>
        <td style="text-align:right">${formatVnd(it.subtotal)}</td>
      </tr>`
      )
      .join('');

    win.document.write(`
      <html><head><title>Hóa đơn ${order.orderId}</title>
      <style>
        body { font-family: monospace; width: 76mm; margin: 0 auto; padding: 8px; font-size: 12px; }
        h2, p { text-align: center; margin: 4px 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th, td { border-bottom: 1px dashed #ccc; padding: 4px 0; text-align: left; vertical-align: top; }
        .total { font-size: 14px; font-weight: bold; text-align: right; margin-top: 8px; }
      </style></head>
      <body>
        <h2>TRÀ SỮA ĐÔ ĐÔ POS</h2>
        <p>Mã đơn: <b>#${order.orderId}</b></p>
        <p>${formatDateTime(order.createdAt)}</p>
        <hr/>
        <div>Khách: ${order.customerName} (${order.phone})</div>
        <div>Địa chỉ: ${order.address}</div>
        <table><thead><tr><th>Món</th><th>SL</th><th style="text-align:right">Tiền</th></tr></thead><tbody>${rowsHtml}</tbody></table>
        <div class="total">Tổng thanh toán: ${formatVnd(order.totalAmount)}</div>
        <p style="margin-top:12px;">Cảm ơn quý khách!</p>
        <script>window.print();</script>
      </body></html>
    `);
    win.document.close();
  }

  async function handleCreatePosOrder(e: FormEvent) {
    e.preventDefault();
    const selected = products.find((p) => p.id === posSku) || products[0];
    await adminApi.createOrder({
      orderId: `POS-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: posName,
      phone: posPhone,
      address: 'Tại quầy cửa hàng',
      paymentMethod: 'cod',
      shippingFee: 0,
      items: [
        {
          productId: selected?.id || 'TS-01',
          name: selected?.name || 'Hồng Trà Mochi Kéo Dài',
          size: posSize,
          quantity: posQty,
          price: selected?.price || 25000,
        },
      ],
    });
    setShowPosModal(false);
    await loadOrders();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">🧾 Quản Lý Hóa Đơn &amp; Pha Chế</h1>
          <p className="text-sm text-slate-500">Xác nhận đơn, chuyển trạng thái pha chế và in bill 80mm</p>
        </div>
        <button
          type="button"
          onClick={() => setShowPosModal(true)}
          className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
        >
          + Tạo đơn POS tại quầy
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm mã đơn, tên khách, SĐT..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-red-500 sm:w-72"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
        >
          <option value="all">Tất cả trạng thái</option>
          {Object.entries(ORDER_STATUS_MAP).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Mã đơn</th>
              <th className="px-4 py-3">Khách hàng</th>
              <th className="px-4 py-3">Chi tiết món</th>
              <th className="px-4 py-3">Tổng tiền</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => {
              const st = ORDER_STATUS_MAP[o.status] || { label: o.status, badge: 'bg-slate-100 text-slate-700' };
              return (
                <tr key={o.orderId} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-extrabold text-slate-900">
                    #{o.orderId}
                    <div className="text-[11px] font-normal text-slate-400">{o.paymentMethod.toUpperCase()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-800">{o.customerName}</div>
                    <div className="text-xs text-slate-500">{o.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {o.items.map((it, idx) => (
                      <div key={idx}>
                        {it.quantity}x {it.name} ({it.size})
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-3 font-extrabold text-red-600">{formatVnd(o.totalAmount)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${st.badge}`}>{st.label}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {o.status === 'pending' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(o.orderId, 'confirmed')}
                          className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-bold text-white"
                        >
                          Xác nhận
                        </button>
                      )}
                      {o.status === 'confirmed' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(o.orderId, 'preparing')}
                          className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white"
                        >
                          Pha chế
                        </button>
                      )}
                      {(o.status === 'preparing' || o.status === 'shipping') && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(o.orderId, 'completed')}
                          className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white"
                        >
                          Hoàn thành
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePrintPos80mm(o)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        🖨️ In 80mm
                      </button>
                      {o.status !== 'completed' && o.status !== 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(o.orderId, 'cancelled')}
                          className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                        >
                          Hủy
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-sm text-slate-400">
                  Không có hóa đơn nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showPosModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={handleCreatePosOrder} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-extrabold text-slate-900">Tạo đơn POS tại quầy</h2>
            <div>
              <label className="text-xs font-bold text-slate-700">Tên khách</label>
              <input value={posName} onChange={(e) => setPosName(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">SĐT khách</label>
              <input value={posPhone} onChange={(e) => setPosPhone(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">Chọn món</label>
              <select value={posSku} onChange={(e) => setPosSku(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatVnd(p.price)}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700">Size</label>
                <select value={posSize} onChange={(e) => setPosSize(e.target.value as 'M' | 'L')} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                  <option value="M">Size M</option>
                  <option value="L">Size L (+10K)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Số lượng</label>
                <input type="number" min={1} value={posQty} onChange={(e) => setPosQty(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowPosModal(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">
                Đóng
              </button>
              <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">
                Tạo hóa đơn
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
