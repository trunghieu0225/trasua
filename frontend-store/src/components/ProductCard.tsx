import Link from "next/link";
import { formatVnd, normalizeImgPath } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)
    : 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${encodeURIComponent(product.id)}`} className="relative aspect-square overflow-hidden bg-amber-50">
        <img
          src={normalizeImgPath(product.image)}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow">
            -{discountPct}%
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-bold text-white">
            Tạm hết hàng
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>⭐ {Number(product.rating || 5).toFixed(1)}</span>
          <span>Đã bán {(product.sold || 0).toLocaleString("vi-VN")}</span>
        </div>

        <Link
          href={`/products/${encodeURIComponent(product.id)}`}
          className="mt-1.5 line-clamp-1 text-base font-bold text-stone-900 transition group-hover:text-red-600"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 flex-1 text-xs text-stone-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <div className="text-lg font-extrabold text-red-600">
              {formatVnd(product.price)}
            </div>
            {hasDiscount && (
              <div className="text-xs text-stone-400 line-through">
                {formatVnd(product.oldPrice!)}
              </div>
            )}
          </div>

          <Link
            href={`/products/${encodeURIComponent(product.id)}`}
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            Chọn món +
          </Link>
        </div>
      </div>
    </div>
  );
}
