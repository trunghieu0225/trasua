"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { storeApi } from "@/lib/api";
import { formatDateTime, formatVnd, ORDER_STATUS_MAP, TIER_LABELS } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import type { Order } from "@/lib/types";

export default function ProfilePage() {
  const { user, hydrated, logout, refreshProfile } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    if (!hydrated || !user) return;
    refreshProfile();
    if (user.phone) {
      storeApi
        .getOrdersByPhone(user.phone)
        .then((res) => setOrders(res.data || []))
        .catch(() => setOrders([]));
    }
  }, [hydrated, user, refreshProfile]);

  async function handleChangePw(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg("");
    try {
      const res = await storeApi.changePassword(oldPw, newPw);
      setOldPw("");
      setNewPw("");
      setPwMsg(`✅ ${res.message}`);
    } catch (err) {
      setPwMsg(`❌ ${(err as Error).message}`);
    }
  }

  if (!hydrated) {
    return <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-stone-500">Đang tải thông tin...</div>;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <h1 className="text-2xl font-extrabold text-stone-900">Thành viên Trà Sữa ĐÔ ĐÔ</h1>
        <p className="mt-2 text-sm text-stone-500">
          Đăng nhập để xem điểm tích lũy, hạng thành viên và lịch sử đơn hàng của bạn.
        </p>
        <Link
          href="/auth"
          className="mt-5 inline-block rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700"
        >
          Đăng nhập / Đăng ký
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-red-600 to-amber-500 p-7 text-white shadow-lg">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-amber-100">
            {TIER_LABELS[user.tier] || user.tier}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold">{user.fullName}</h1>
          <div className="mt-1 text-sm text-amber-50">
            @{user.username} • {user.phone}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-white/15 px-5 py-3 text-center backdrop-blur">
            <div className="text-xs text-amber-100">Điểm tích lũy</div>
            <div className="text-2xl font-extrabold">{user.points}</div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-amber-50"
          >
            Đăng xuất
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {/* Order history */}
        <div className="md:col-span-2">
          <h2 className="text-lg font-extrabold text-stone-900">📜 Lịch sử đơn hàng</h2>
          <div className="mt-4 space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-stone-500">
                Bạn chưa có đơn hàng nào gắn với số điện thoại {user.phone}.
              </div>
            ) : (
              orders.map((o) => {
                const st = ORDER_STATUS_MAP[o.status] || { label: o.status, color: "bg-stone-100 text-stone-700" };
                return (
                  <Link
                    key={o.orderId}
                    href={`/order-tracking?code=${encodeURIComponent(o.orderId)}`}
                    className="flex items-center justify-between rounded-2xl border border-amber-100 bg-white p-4 shadow-sm transition hover:border-red-300"
                  >
                    <div>
                      <div className="text-sm font-extrabold text-stone-900">#{o.orderId}</div>
                      <div className="text-xs text-stone-500">{formatDateTime(o.createdAt)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-red-600">{formatVnd(o.totalAmount)}</div>
                      <span className={`mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${st.color}`}>
                        {st.label}
                      </span>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>

        {/* Change password */}
        <div>
          <h2 className="text-lg font-extrabold text-stone-900">🔒 Đổi mật khẩu</h2>
          <form onSubmit={handleChangePw} className="mt-4 space-y-3 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div>
              <label className="text-xs font-bold text-stone-700">Mật khẩu cũ</label>
              <input
                type="password"
                required
                value={oldPw}
                onChange={(e) => setOldPw(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Mật khẩu mới (≥ 6 ký tự)</label>
              <input
                type="password"
                required
                minLength={6}
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-red-500"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white hover:bg-red-600"
            >
              Cập nhật mật khẩu
            </button>
            {pwMsg && <p className="text-xs font-semibold text-stone-700">{pwMsg}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
