"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatVnd, normalizeImgPath } from "@/lib/format";

export default function CartPage() {
  const { cart, cartTotal, updateCartQty, removeCartItem, clearCart, hydrated } = useStore();

  if (!hydrated) {
    return <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-stone-500">Đang tải giỏ hàng...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-stone-900">🛒 Giỏ Hàng Của Bạn</h1>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-bold text-stone-500 hover:text-red-600"
          >
            Xóa tất cả
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-amber-100 bg-white p-12 text-center shadow-sm">
          <div className="text-5xl">🧋</div>
          <h2 className="mt-3 text-lg font-bold text-stone-800">Giỏ hàng đang trống</h2>
          <p className="mt-1 text-sm text-stone-500">
            Hãy chọn cho mình một ly Trà Sữa Mochi Kéo Dài chuẩn vị nhé!
          </p>
          <Link
            href="/menu"
            className="mt-5 inline-block rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-700"
          >
            Xem Thực Đơn Ngay
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            {cart.map((item) => (
              <div
                key={item.itemKey}
                className="flex gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm"
              >
                <img
                  src={normalizeImgPath(item.image)}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">{item.name}</h3>
                      <p className="mt-0.5 text-xs text-stone-500">
                        Size {item.size} • Đường {item.sugar} • Đá {item.ice}
                      </p>
                      {item.toppings.length > 0 && (
                        <p className="mt-0.5 text-xs text-red-600">
                          + {item.toppings.join(", ")}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.itemKey)}
                      className="text-xs font-bold text-stone-400 hover:text-red-600"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-stone-200">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.itemKey, -1)}
                        className="px-2.5 py-1 text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.itemKey, 1)}
                        className="px-2.5 py-1 text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-extrabold text-red-600">
                      {formatVnd(item.subtotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <h2 className="text-base font-extrabold text-stone-900">Tóm tắt đơn hàng</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Tạm tính</span>
                <span className="font-bold text-stone-900">{formatVnd(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Phí giao hàng dự kiến</span>
                <span>15.000 ₫</span>
              </div>
              <div className="border-t border-stone-100 pt-2 flex justify-between text-base font-extrabold">
                <span>Tổng dự kiến</span>
                <span className="text-red-600">{formatVnd(cartTotal + 15000)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-5 block w-full rounded-xl bg-red-600 py-3 text-center text-sm font-bold text-white transition hover:bg-red-700"
            >
              Tiến hành thanh toán →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
