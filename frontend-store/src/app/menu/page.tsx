"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { storeApi } from "@/lib/api";
import { CATEGORIES } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/types";

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "all";

  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"sold" | "price-asc" | "price-desc">("sold");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCategory(searchParams.get("cat") || "all");
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    storeApi
      .getProducts()
      .then((res) => setProducts(res.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (search.trim()) {
      const kw = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(kw) ||
          p.id.toLowerCase().includes(kw) ||
          p.description.toLowerCase().includes(kw)
      );
    }
    if (sortBy === "sold") list.sort((a, b) => (b.sold || 0) - (a.sold || 0));
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, search, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">🧋 Thực Đơn Trà Sữa ĐÔ ĐÔ</h1>
          <p className="mt-1 text-sm text-stone-500">
            Chọn món yêu thích, tùy chỉnh Size M/L, % Đường, % Đá và Topping theo gu
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm tên món hoặc mã SKU..."
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm outline-none focus:border-red-500 sm:w-64"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "sold" | "price-asc" | "price-desc")}
            className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-red-500"
          >
            <option value="sold">Bán chạy nhất</option>
            <option value="price-asc">Giá thấp đến cao</option>
            <option value="price-desc">Giá cao đến thấp</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? "bg-red-600 text-white shadow"
                  : "border border-stone-200 bg-white text-stone-700 hover:border-red-400"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-stone-100" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
          Không tìm thấy đồ uống nào phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-500">Đang tải thực đơn...</div>}>
      <MenuContent />
    </Suspense>
  );
}
