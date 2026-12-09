"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { storeApi } from "@/lib/api";
import { formatVnd } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

const VN_PHONE_REGEX = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, user, clearCart, hydrated } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "vietqr">("cod");

  const [voucherCode, setVoucherCode] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState<{ code: string; discountAmount: number; description?: string } | null>(null);
  const [voucherMsg, setVoucherMsg] = useState("");

  const [sessionOrderId] = useState(() => `TS-${Math.floor(1000 + Math.random() * 9000)}`);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.fullName || "");
      setPhone((prev) => prev || user.phone || "");
    }
  }, [user]);

  const shippingFee = cart.length > 0 ? 15000 : 0;
  const discountAmount = appliedVoucher?.discountAmount || 0;
  const finalTotal = Math.max(0, cartTotal + shippingFee - discountAmount);

  const vietQrUrl = useMemo(() => {
    const memo = encodeURIComponent(`DODO ${sessionOrderId}`);
    return `https://img.vietqr.io/image/vietinbank-0868870869-compact2.png?amount=${finalTotal}&addInfo=${memo}&accountName=NGO%20MANH%20HIEU`;
  }, [finalTotal, sessionOrderId]);

  async function handleApplyVoucher() {
    const code = voucherCode.trim().toUpperCase();
    if (!code) return;
    setVoucherMsg("");
    try {
      const res = await storeApi.applyVoucher(code, cartTotal);
      setAppliedVoucher({
        code: res.voucher.code,
        discountAmount: res.voucher.discountAmount,
        description: res.voucher.description,
      });
      setVoucherMsg(`✅ ${res.message}`);
    } catch (err) {
      setAppliedVoucher(null);
      setVoucherMsg(`❌ ${(err as Error).message}`);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (cart.length === 0) {
      setErrorMsg("Giỏ hàng đang trống!");
      return;
    }

    const cleanPhone = phone.trim().replace(/\s+/g, "");
    if (!VN_PHONE_REGEX.test(cleanPhone)) {
      setErrorMsg("Số điện thoại không hợp lệ! Vui lòng nhập đúng 10 số (03, 05, 07, 08, 09).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await storeApi.createOrder({
        orderId: sessionOrderId,
        customerName: name.trim(),
        phone: cleanPhone,
        address: address.trim(),
        notes: note.trim(),
        items: cart,
        paymentMethod,
        voucherCode: appliedVoucher?.code || "",
        discountAmount,
        shippingFee,
      });

      if (paymentMethod === "vietqr") {
        await storeApi
          .notifyTransfer({
            orderId: res.orderId,
            customerName: name.trim(),
            customerPhone: cleanPhone,
            amount: res.totalAmount,
            bankName: "VietinBank (CN Tiên Sơn)",
            accountNumber: "0868870869",
            accountName: "NGO MANH HIEU",
            note: `DODO ${res.orderId} - ${name.trim()}`,
          })
          .catch(() => {});
      }

      clearCart();
      router.push(`/order-tracking?code=${encodeURIComponent(res.orderId)}`);
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-stone-500">Đang tải...</div>;
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="text-2xl font-extrabold">Giỏ hàng đang trống</h1>
        <Link href="/menu" className="mt-4 inline-block rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white">
          Quay lại chọn món
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-extrabold text-stone-900">💳 Thanh Toán Đơn Hàng</h1>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-8 md:grid-cols-5">
        <div className="space-y-6 md:col-span-3">
          <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
            <h2 className="text-base font-extrabold text-stone-900">1. Thông tin giao hàng</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-bold text-stone-700">Họ và tên người nhận *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Số điện thoại (10 số) *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0912345678"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Địa chỉ giao hàng *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Ghi chú cho quán / shipper</label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="VD: Giao giờ hành chính, gọi trước khi tới..."
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm outline-none focus:border-red-500"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
            <h2 className="text-base font-extrabold text-stone-900">2. Phương thức thanh toán</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`rounded-xl border p-4 text-left transition ${
                  paymentMethod === "cod" ? "border-red-600 bg-red-50" : "border-stone-200"
                }`}
              >
                <div className="text-sm font-bold text-stone-900">💵 Tiền mặt (COD)</div>
                <div className="mt-0.5 text-xs text-stone-500">Thanh toán khi nhận trà sữa</div>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("vietqr")}
                className={`rounded-xl border p-4 text-left transition ${
                  paymentMethod === "vietqr" ? "border-red-600 bg-red-50" : "border-stone-200"
                }`}
              >
                <div className="text-sm font-bold text-stone-900">🏦 Chuyển khoản VietQR</div>
                <div className="mt-0.5 text-xs text-stone-500">Quét mã QR ngân hàng tự động</div>
              </button>
            </div>

            {paymentMethod === "vietqr" && (
              <div className="mt-4 flex flex-col items-center rounded-2xl border border-sky-200 bg-sky-50/50 p-4 text-center">
                <img
                  src={vietQrUrl}
                  alt="Mã VietQR thanh toán"
                  className="h-56 w-56 rounded-xl border border-white bg-white p-2 shadow"
                />
                <p className="mt-2 text-xs font-bold text-stone-800">
                  VietinBank • STK: 0868870869 • NGO MANH HIEU
                </p>
                <p className="text-xs text-stone-600">
                  Nội dung: <strong>DODO {sessionOrderId}</strong> • Số tiền:{" "}
                  <strong className="text-red-600">{formatVnd(finalTotal)}</strong>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-amber-100 bg-white p-6 shadow-sm md:col-span-2">
          <h2 className="text-base font-extrabold text-stone-900">Đơn hàng #{sessionOrderId}</h2>

          <div className="mt-4 max-h-60 space-y-2.5 overflow-y-auto border-b border-stone-100 pb-4 text-xs">
            {cart.map((item) => (
              <div key={item.itemKey} className="flex justify-between gap-2">
                <div>
                  <span className="font-bold text-stone-800">
                    {item.quantity}x {item.name}
                  </span>
                  <div className="text-stone-500">
                    Size {item.size} • {item.sugar} đường • {item.ice} đá
                  </div>
                </div>
                <span className="shrink-0 font-bold text-stone-900">{formatVnd(item.subtotal)}</span>
              </div>
            ))}
          </div>

          {/* Voucher */}
          <div className="mt-4">
            <label className="text-xs font-bold text-stone-700">Mã ưu đãi (Voucher)</label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder="VD: BANMOI10, DODO20"
                className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-xs uppercase outline-none focus:border-red-500"
              />
              <button
                type="button"
                onClick={handleApplyVoucher}
                className="rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-600"
              >
                Áp dụng
              </button>
            </div>
            {voucherMsg && <p className="mt-1.5 text-xs font-medium text-stone-700">{voucherMsg}</p>}
          </div>

          <div className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Tiền món</span>
              <span>{formatVnd(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Phí vận chuyển</span>
              <span>{formatVnd(shippingFee)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between font-semibold text-emerald-600">
                <span>Giảm giá ({appliedVoucher?.code})</span>
                <span>−{formatVnd(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-stone-100 pt-2 text-lg font-extrabold">
              <span>Tổng thanh toán</span>
              <span className="text-red-600">{formatVnd(finalTotal)}</span>
            </div>
          </div>

          {errorMsg && (
            <div className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 w-full rounded-xl bg-red-600 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:opacity-60"
          >
            {submitting
              ? "Đang gửi đơn hàng..."
              : paymentMethod === "vietqr"
                ? "Tôi đã chuyển khoản & Đặt đơn"
                : "Xác nhận đặt hàng"}
          </button>
        </div>
      </form>
    </div>
  );
}
