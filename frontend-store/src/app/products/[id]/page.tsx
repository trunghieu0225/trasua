"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { storeApi } from "@/lib/api";
import { formatDateTime, formatVnd, normalizeImgPath } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import type { Product, Review, Topping } from "@/lib/types";

const SUGAR_OPTIONS = ["100%", "70%", "50%", "30%", "0%"];
const ICE_OPTIONS = ["100%", "70%", "50%", "0% (Không đá)"];

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart, user } = useStore();
  const prodId = decodeURIComponent(params.id || "TS-01");

  const [product, setProduct] = useState<Product | null>(null);
  const [toppings, setToppings] = useState<Topping[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const [size, setSize] = useState<"M" | "L">("M");
  const [sugar, setSugar] = useState("100%");
  const [ice, setIce] = useState("100%");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addedMsg, setAddedMsg] = useState("");

  const [revStars, setRevStars] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [revNotice, setRevNotice] = useState("");

  useEffect(() => {
    setLoading(true);
    Promise.all([
      storeApi.getProductById(prodId),
      storeApi.getToppings(),
      storeApi.getProductReviews(prodId).catch(() => ({ data: [] as Review[] })),
    ])
      .then(([pRes, tRes, rRes]) => {
        setProduct(pRes.data);
        setToppings(tRes.data || []);
        setReviews(rRes.data || []);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [prodId]);

  const unitPrice = useMemo(() => {
    if (!product) return 0;
    const sizeExtra = size === "L" ? 10000 : 0;
    const toppingExtra = selectedToppings.reduce((sum, name) => {
      const found = toppings.find((t) => t.name === name);
      return sum + (found ? found.price : 0);
    }, 0);
    return product.price + sizeExtra + toppingExtra;
  }, [product, size, selectedToppings, toppings]);

  function toggleTopping(name: string) {
    setSelectedToppings((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }

  function handleAddToCart(goCart = false) {
    if (!product) return;
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size,
      sugar,
      ice,
      toppings: selectedToppings,
      unitPrice,
      quantity,
    });
    if (goCart) {
      router.push("/cart");
    } else {
      setAddedMsg(`Đã thêm ${quantity} ly ${product.name} vào giỏ!`);
      setTimeout(() => setAddedMsg(""), 2500);
    }
  }

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!revComment.trim() || !product) return;
    try {
      await storeApi.createReview({
        sanPhamId: product.dbId,
        productId: product.id,
        khachHangId: user?.customerId || 1,
        hoTen: user?.fullName || "Khách Hàng",
        soSao: revStars,
        noiDung: revComment.trim(),
      });
      setRevComment("");
      setRevNotice("Cảm ơn bạn đã gửi đánh giá!");
      const refreshed = await storeApi.getProductReviews(prodId);
      setReviews(refreshed.data || []);
    } catch (err) {
      setRevNotice((err as Error).message);
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-stone-500">Đang tải thông tin sản phẩm...</div>;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center">
        <p className="text-stone-600">Không tìm thấy sản phẩm.</p>
        <Link href="/menu" className="mt-4 inline-block rounded-full bg-red-600 px-5 py-2 text-sm font-bold text-white">
          Quay lại Thực đơn
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link href="/menu" className="text-xs font-bold text-stone-500 hover:text-red-600">
        ← Quay lại Thực đơn
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-3xl border border-amber-100 bg-white shadow-sm">
          <img
            src={normalizeImgPath(product.image)}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        {/* Customizer */}
        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            SKU: {product.id} • ⭐ {Number(product.rating || 5).toFixed(1)} • Đã bán {product.sold.toLocaleString("vi-VN")}
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-stone-900">{product.name}</h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{product.description}</p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-red-600">{formatVnd(unitPrice)}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-sm text-stone-400 line-through">{formatVnd(product.oldPrice)}</span>
            )}
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="text-xs font-bold uppercase text-stone-700">1. Chọn Size ly</div>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSize("M")}
                className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                  size === "M" ? "border-red-600 bg-red-50 text-red-700" : "border-stone-200 bg-white"
                }`}
              >
                Size M (Chuẩn +0đ)
              </button>
              <button
                type="button"
                onClick={() => setSize("L")}
                className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                  size === "L" ? "border-red-600 bg-red-50 text-red-700" : "border-stone-200 bg-white"
                }`}
              >
                Size L (+10.000đ)
              </button>
            </div>
          </div>

          {/* Sugar & Ice */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-xs font-bold uppercase text-stone-700">2. Mức Đường</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUGAR_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSugar(opt)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      sugar === opt ? "border-red-600 bg-red-600 text-white" : "border-stone-200 bg-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-stone-700">3. Mức Đá</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ICE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setIce(opt)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      ice === opt ? "border-red-600 bg-red-600 text-white" : "border-stone-200 bg-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Toppings */}
          <div className="mt-5">
            <div className="text-xs font-bold uppercase text-stone-700">4. Thêm Topping</div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {toppings.filter((t) => t.inStock).map((t) => {
                const checked = selectedToppings.includes(t.name);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTopping(t.name)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      checked ? "border-red-600 bg-red-50 text-red-700" : "border-stone-200 bg-white text-stone-700"
                    }`}
                  >
                    <span className="truncate pr-2">{checked ? "✓ " : "+ "} {t.name}</span>
                    <span className="shrink-0 font-bold">+{formatVnd(t.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-stone-200 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-base font-bold text-stone-700"
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2.5 text-base font-bold text-stone-700"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => handleAddToCart(false)}
              className="flex-1 rounded-xl border-2 border-red-600 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              🛒 Thêm giỏ ({formatVnd(unitPrice * quantity)})
            </button>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => handleAddToCart(true)}
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              Đặt ngay
            </button>
          </div>

          {addedMsg && (
            <div className="mt-3 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
              ✅ {addedMsg}
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-14 border-t border-amber-100 pt-10">
        <h2 className="text-xl font-extrabold text-stone-900">⭐ Đánh giá từ khách hàng ({reviews.length})</h2>

        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <form onSubmit={handleSubmitReview} className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-stone-900">Viết đánh giá của bạn</h3>
            <div className="mt-3 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRevStars(star)}
                  className={`text-xl ${star <= revStars ? "text-amber-400" : "text-stone-300"}`}
                >
                  ★
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Cảm nhận của bạn về hương vị, topping..."
              className="mt-3 w-full rounded-xl border border-stone-200 p-3 text-xs outline-none focus:border-red-500"
              required
            />
            <button
              type="submit"
              className="mt-3 w-full rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white hover:bg-red-600"
            >
              Gửi đánh giá
            </button>
            {revNotice && <p className="mt-2 text-xs font-semibold text-emerald-600">{revNotice}</p>}
          </form>

          <div className="space-y-3 md:col-span-2">
            {reviews.length === 0 ? (
              <p className="text-sm text-stone-500">Chưa có đánh giá nào cho món này.</p>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="rounded-2xl border border-stone-100 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-stone-900">{rev.ho_ten}</span>
                    <span className="text-xs text-stone-400">{formatDateTime(rev.ngay_tao)}</span>
                  </div>
                  <div className="mt-1 text-xs text-amber-500">{"★".repeat(rev.so_sao)}</div>
                  <p className="mt-1.5 text-sm text-stone-700">{rev.noi_dung}</p>
                  {rev.phan_hoi_admin && (
                    <div className="mt-2.5 rounded-xl bg-amber-50 p-3 text-xs text-stone-700">
                      <strong className="text-red-600">Phản hồi từ ĐÔ ĐÔ:</strong> {rev.phan_hoi_admin}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
