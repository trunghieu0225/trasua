"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";

const NAV_ITEMS = [
  { href: "/", label: "Trang Chủ" },
  { href: "/menu", label: "Thực Đơn" },
  { href: "/order-tracking", label: "Tra Cứu Đơn" },
  { href: "/profile", label: "Thành Viên" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, user, hydrated } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-amber-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/images/dodo-logo.svg"
            alt="Trà Sữa ĐÔ ĐÔ"
            className="h-9 w-9 rounded-full border border-red-200 bg-red-50 p-1"
          />
          <span className="text-xl font-extrabold tracking-tight text-stone-900">
            <span className="text-red-600">ĐÔ</span> ĐÔ
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-red-600"
                    : "text-stone-600 hover:text-red-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-semibold text-stone-800 transition hover:border-red-300 hover:bg-red-50"
          >
            <span>🛒</span>
            <span className="hidden sm:inline">Giỏ hàng</span>
            {hydrated && cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {hydrated && user ? (
            <Link
              href="/profile"
              className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              {user.fullName.split(" ").slice(-1)[0]} ({user.points}đ)
            </Link>
          ) : (
            <Link
              href="/auth"
              className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              Đăng nhập
            </Link>
          )}
        </div>
      </div>

      {/* Mobile quick nav */}
      <div className="flex items-center justify-around border-t border-stone-100 bg-white px-2 py-2 text-xs font-semibold md:hidden">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={
              pathname === item.href ? "text-red-600" : "text-stone-600"
            }
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
