import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <img src="/images/dodo-logo.svg" alt="Đô Đô POS" className="h-11 w-11 rounded-full border border-red-200 bg-red-50 p-1" />
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              ĐÔ ĐÔ <span className="text-red-600">POS ADMIN</span>
            </h1>
            <p className="text-xs text-slate-500">Đăng nhập Quản lý / Thu ngân / Pha chế</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700">Tên đăng nhập</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Mật khẩu</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-red-500"
            />
          </div>

          {error && <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-red-600 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? 'Đang xác thực...' : 'Đăng nhập vào POS'}
          </button>
        </form>

        <div className="mt-5 rounded-2xl bg-slate-50 p-3.5 text-xs text-slate-600">
          <div className="font-bold text-slate-800">Tài khoản thử nghiệm (Mật khẩu: 123456):</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              { u: 'admin', label: '👑 Quản lý' },
              { u: 'thungan', label: '💼 Thu ngân' },
              { u: 'phache', label: '🧋 Pha chế' },
            ].map((acc) => (
              <button
                key={acc.u}
                type="button"
                onClick={() => {
                  setUsername(acc.u);
                  setPassword('123456');
                }}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold hover:border-red-400"
              >
                {acc.label} ({acc.u})
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
