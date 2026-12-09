"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { storeApi } from "@/lib/api";
import { formatDateTime, formatVnd, ORDER_STATUS_MAP } from "@/lib/format";
import type { Order } from "@/lib/types";

const STEPS = [
  { key: "pending", label: "Chờ xác nhận" },
  { key: "confirmed", label: "Đã xác nhận" },
  { key: "preparing", label: "Đang pha chế" },
  { key: "shipping", label: "Đang giao" },
  { key: "completed", label: "Hoàn thành" },
];

function OrderTrackingContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") || "";

  const [queryKey, setQueryKey] = useState(initialCode);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [actionMsg, setActionMsg] = useState("");

  const [complaintContent, setComplaintContent] = useState("");
  const [complaintNotice, setComplaintNotice] = useState("");

  const searchOrder = useCallback(async (key: string) => {
    const trimmed = key.trim();
    if (!trimmed) return;
    setLoading(true);
    setErrorMsg("");
    setActionMsg("");
    try {
      const res = await storeApi.getOrderByKey(trimmed);
      setOrder(res.data);
    } catch (err) {
      setOrder(null);
      setErrorMsg((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialCode) {
      setQueryKey(initialCode);
      searchOrder(initialCode);
    }
  }, [initialCode, searchOrder]);

  async function handleCancel() {
    if (!order) return;
    try {
      await storeApi.cancelOrder(order.orderId);
      setActionMsg("Đã hủy đơn hàng thành công.");
      await searchOrder(order.orderId);
    } catch (err) {
      setActionMsg((err as Error).message);
    }
  }

  async function handleComplaint(e: React.FormEvent) {
    e.preventDefault();
    if (!complaintContent.trim()) return;
    try {
      const res = await storeApi.createComplaint({
        orderId: order?.orderId || queryKey,
        customerName: order?.customerName || "Khách Hàng",
        phone: order?.phone || "",
        category: "chat_luong",
        content: complaintContent.trim(),
      });
      setComplaintContent("");
      setComplaintNotice(`✅ ${res.message}`);
    } catch (err) {
      setComplaintNotice(`❌ ${(err as Error).message}`);
    }
  }

  const currentStepIdx = order ? STEPS.findIndex((s) => s.key === order.status) : -1;
  const statusInfo = order ? ORDER_STATUS_MAP[order.status] || { label: order.status, color: "bg-stone-100 text-stone-700" } : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-stone-900">🛵 Tra Cứu Tình Trạng Đơn Hàng</h1>
      <p className="mt-1 text-sm text-stone-500">
        Nhập mã đơn hàng (VD: TS-1234) hoặc Số điện thoại đặt hàng để theo dõi
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          searchOrder(queryKey);
        }}
        className="mt-5 flex gap-3"
      >
        <input
          type="text"
          value={queryKey}
          onChange={(e) => setQueryKey(e.target.value)}
          placeholder="Nhập mã đơn hàng hoặc SĐT..."
          className="flex-1 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {loading ? "Đang tìm..." : "Tra cứu"}
        </button>
      </form>

      {errorMsg && (
        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {order && (
        <div className="mt-6 space-y-6">
          <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-stone-500">Mã đơn hàng • {formatDateTime(order.createdAt)}</div>
                <h2 className="text-xl font-extrabold text-stone-900">#{order.orderId}</h2>
              </div>
              {statusInfo && (
                <span className={`rounded-full border px-3.5 py-1 text-xs font-bold ${statusInfo.color}`}>
                  {statusInfo.label}
                </span>
              )}
            </div>

            {order.status !== "cancelled" && (
              <div className="mt-6 grid grid-cols-5 gap-2">
                {STEPS.map((st, idx) => {
                  const done = currentStepIdx >= idx;
                  return (
                    <div key={st.key} className="text-center">
                      <div
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                          done ? "bg-red-600 text-white" : "bg-stone-100 text-stone-400"
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className={`mt-1.5 text-[11px] font-semibold ${done ? "text-red-600" : "text-stone-400"}`}>
                        {st.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid gap-3 border-t border-stone-100 pt-4 text-sm sm:grid-cols-2">
              <div>
                <div className="text-xs text-stone-400">Người nhận</div>
                <div className="font-bold text-stone-800">{order.customerName} ({order.phone})</div>
                <div className="text-xs text-stone-600">{order.address}</div>
              </div>
              <div className="sm:text-right">
                <div className="text-xs text-stone-400">Thanh toán ({order.paymentMethod.toUpperCase()})</div>
                <div className="text-lg font-extrabold text-red-600">{formatVnd(order.totalAmount)}</div>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-xs">
              {order.items.map((it, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>
                    <strong>{it.quantity}x {it.name}</strong> (Size {it.size}, {it.sugar} đường, {it.ice} đá
                    {it.toppings.length > 0 ? `, + ${it.toppings.join(", ")}` : ""})
                  </span>
                  <span className="font-bold">{formatVnd(it.subtotal)}</span>
                </div>
              ))}
            </div>

            {(order.status === "pending" || order.status === "confirmed") && (
              <div className="mt-5 flex justify-end border-t border-stone-100 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-xl border border-rose-300 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  Hủy đơn hàng này
                </button>
              </div>
            )}

            {actionMsg && <p className="mt-3 text-xs font-bold text-emerald-600">{actionMsg}</p>}
          </div>

          {/* Complaint form */}
          <form onSubmit={handleComplaint} className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-stone-900">📩 Gửi phản ánh / Khiếu nại về đơn #{order.orderId}</h3>
            <textarea
              rows={3}
              required
              value={complaintContent}
              onChange={(e) => setComplaintContent(e.target.value)}
              placeholder="Mô tả vấn đề bạn gặp phải (thiếu topping, giao trễ, nhầm món...)"
              className="mt-3 w-full rounded-xl border border-stone-200 p-3 text-sm outline-none focus:border-red-500"
            />
            <button
              type="submit"
              className="mt-3 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-600"
            >
              Gửi phản ánh tới Quản lý
            </button>
            {complaintNotice && <p className="mt-2 text-xs font-semibold text-stone-700">{complaintNotice}</p>}
          </form>
        </div>
      )}
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-10 text-sm text-stone-500">Đang tải trang tra cứu...</div>}>
      <OrderTrackingContent />
    </Suspense>
  );
}
