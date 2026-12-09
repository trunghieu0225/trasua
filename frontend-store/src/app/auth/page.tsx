"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";

export default function AuthPage() {
  const router = useRouter();
  const { login, register } = useStore();

  const [tab, setTab] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      await login(username, password);
      router.push("/profile");
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      await register({ username, password, fullName, phone, email });
      router.push("/profile");
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border border-amber-100 bg-white p-7 shadow-lg">
        <div className="grid grid-cols-2 rounded-xl bg-stone-100 p-1 text-sm font-bold">
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setErrorMsg("");
            }}
            className={`rounded-lg py-2 transition ${
              tab === "login" ? "bg-white text-red-600 shadow-sm" : "text-stone-600"
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("register");
              setErrorMsg("");
            }}
            className={`rounded-lg py-2 transition ${
              tab === "register" ? "bg-white text-red-600 shadow-sm" : "text-stone-600"
            }`}
          >
            Đăng ký
          </button>
        </div>

        {tab === "login" ? (
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-stone-700">Tên đăng nhập hoặc SĐT</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="phucle hoặc 0987654321"
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Mật khẩu</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
              />
            </div>

            {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>

            <div className="rounded-xl bg-amber-50 p-3 text-xs text-stone-600">
              <div><strong>Tài khoản khách mẫu:</strong> <code>phucle</code> / <code>123456</code></div>
              <div><strong>Tài khoản Admin:</strong> <code>admin</code> / <code>123456</code></div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="mt-6 space-y-3.5">
            <div>
              <label className="text-xs font-bold text-stone-700">Họ và tên *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Tên đăng nhập *</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm outline-none focus:border-red-500"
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
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Mật khẩu (tối thiểu 6 ký tự) *</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm outline-none focus:border-red-500"
              />
            </div>

            {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
            >
              {loading ? "Đang tạo tài khoản..." : "Đăng ký (Tặng 50 điểm 🎁)"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
