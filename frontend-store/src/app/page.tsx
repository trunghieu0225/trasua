"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { storeApi } from "@/lib/api";
import { CATEGORIES } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/types";

const PROMO_CODES = [
  { code: "BANMOI10", title: "Giảm 10% bạn mới", desc: "Áp dụng cho đơn từ 50.000đ (tối đa 20K)" },
  { code: "FREESHIP", title: "Miễn phí giao hàng", desc: "Giảm 15.000đ phí ship cho đơn từ 80.000đ" },
  { code: "DODO20", title: "Giảm thẳng 20.000đ", desc: "Dành cho hóa đơn từ 100.000đ" },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState("");

  useEffect(() => {
    storeApi
      .getProducts()
      .then((res) => setProducts(res.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const bestSellers = [...products]
    .sort((a, b) => (b.sold || 0) - (a.sold || 0))
    .slice(0, 8);

  function handleCopy(code: string) {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-amber-50/70 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-bold text-red-600 shadow-sm">
              🍡 Tiên Phong Trà Sữa Mochi Kéo Dài
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-stone-900 md:text-5xl">
              Thưởng thức <span className="text-red-600">Trà Sữa ĐÔ ĐÔ</span>
              <br />
              Mochi Kéo Dài Đậm Vị
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Topping Mochi Kéo Dài dẻo quánh độc quyền hòa quyện cùng hồng trà sữa đậm vị,
              Series Tiramisu Ovaltine béo ngậy và trà hoa quả thanh mát chỉ từ{" "}
              <strong className="text-red-600">21.000đ – 25.000đ</strong>.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700"
              >
                🛒 Đặt Món Ngay
              </Link>
              <Link
                href="/menu?cat=mochi"
                className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-bold text-stone-800 transition hover:border-red-500 hover:text-red-600"
              >
                🍡 Series Mochi
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/products/hong-tra-mochi-keo-dai.jpg"
              alt="Hồng Trà Mochi Kéo Dài"
              className="aspect-square w-full rounded-3xl object-cover shadow-xl"
            />
            <img
              src="/images/products/hong-tra-tiramisu-ovaltine.jpg"
              alt="Hồng Trà Tiramisu Ovaltine"
              className="mt-6 aspect-square w-full rounded-3xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-stone-900">Khám phá theo Series</h2>
          <Link href="/menu" className="text-sm font-bold text-red-600 hover:underline">
            Xem tất cả →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.id === "all" ? "/menu" : `/menu?cat=${cat.id}`}
              className="flex flex-col items-center justify-center rounded-2xl border border-amber-100 bg-white p-3.5 text-center shadow-sm transition hover:border-red-400 hover:bg-red-50/40"
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="mt-1.5 text-xs font-bold text-stone-800">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo Vouchers */}
      <section className="mx-auto max-w-6xl px-4 py-4">
        <div className="grid gap-4 md:grid-cols-3">
          {PROMO_CODES.map((v) => (
            <div
              key={v.code}
              className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-red-300 bg-red-50/60 p-4"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Mã: {v.code}
                </div>
                <div className="mt-0.5 text-sm font-extrabold text-stone-900">{v.title}</div>
                <div className="text-xs text-stone-600">{v.desc}</div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(v.code)}
                className="shrink-0 rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700"
              >
                {copiedCode === v.code ? "Đã copy ✓" : "Copy mã"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-stone-900">🔥 Món Best-Seller Nhà ĐÔ ĐÔ</h2>
            <p className="mt-1 text-sm text-stone-500">
              Top đồ uống được yêu thích và đặt nhiều nhất tuần qua
            </p>
          </div>
          <Link
            href="/menu"
            className="rounded-full border border-stone-200 px-4 py-2 text-xs font-bold text-stone-700 hover:border-red-500 hover:text-red-600"
          >
            Xem toàn bộ thực đơn
          </Link>
        </div>

        {loading ? (
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl bg-stone-100" />
            ))}
          </div>
        ) : bestSellers.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-sm text-stone-700">
            Không tải được danh sách sản phẩm. Hãy đảm bảo Backend API ASP.NET Core đang chạy tại{" "}
            <code className="font-bold">http://localhost:5000</code>.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
