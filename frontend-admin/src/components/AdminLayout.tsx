import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Coffee,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Receipt,
  Star,
  Store,
  Truck,
  UserCheck,
  Users,
} from 'lucide-react';
import { API_BASE, STORE_URL, adminApi } from '../lib/api';
import { formatDateTime, formatVnd } from '../lib/format';
import { useAuth } from '../context/AuthContext';
import type { NotificationItem } from '../lib/types';

const NAV_LINKS = [
  { to: '/', label: 'Tổng Quan', icon: LayoutDashboard, end: true },
  { to: '/orders', label: 'Hóa Đơn POS', icon: Receipt },
  { to: '/products', label: 'Sản Phẩm & Topping', icon: Coffee },
  { to: '/customers', label: 'Khách Hàng & Khiếu Nại', icon: Users },
  { to: '/reviews', label: 'Đánh Giá', icon: Star },
  { to: '/staff', label: 'Nhân Viên & Nhiệm Vụ', icon: UserCheck },
  { to: '/suppliers', label: 'Nhà Cung Cấp', icon: Truck },
  { to: '/marketing', label: 'Voucher & Truyền Thông', icon: Megaphone },
  { to: '/reports', label: 'Báo Cáo Doanh Thu', icon: BarChart3 },
];

function playTingTingChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq: number, startOffset: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.25, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration);
    };

    playTone(1318.51, 0, 0.45);
    playTone(1975.53, 0.12, 0.75);
  } catch {
    // Audio playback blocked before first user gesture
  }
}

export function AdminLayout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [liveBanner, setLiveBanner] = useState<string>('');
  const seenIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    adminApi
      .getNotifications()
      .then((res) => {
        setNotifications(res.data || []);
        setUnreadCount(res.unreadCount || 0);
        (res.data || []).forEach((n) => seenIdsRef.current.add(n.id));
      })
      .catch(() => {});

    const es = new EventSource(`${API_BASE}/events`);

    es.addEventListener('notification:new', (evt) => {
      try {
        const notif = JSON.parse((evt as MessageEvent).data) as NotificationItem;
        if (seenIdsRef.current.has(notif.id)) return;
        seenIdsRef.current.add(notif.id);

        playTingTingChime();
        setNotifications((prev) => [notif, ...prev]);
        setUnreadCount((c) => c + 1);
        setLiveBanner(`🔔 VietQR mới #${notif.orderId}: ${formatVnd(notif.amount)} từ ${notif.customerName}`);
        setTimeout(() => setLiveBanner(''), 6000);
      } catch {}
    });

    es.addEventListener('order:created', (evt) => {
      try {
        const info = JSON.parse((evt as MessageEvent).data) as { orderId: string; customerName: string; totalAmount: number };
        playTingTingChime();
        setLiveBanner(`🧾 Đơn mới #${info.orderId} (${info.customerName}) - ${formatVnd(info.totalAmount)}`);
        setTimeout(() => setLiveBanner(''), 6000);
      } catch {}
    });

    es.addEventListener('complaint:new', (evt) => {
      try {
        const comp = JSON.parse((evt as MessageEvent).data) as { id: string; customerName: string };
        setLiveBanner(`⚠️ Khiếu nại mới #${comp.id} từ ${comp.customerName}`);
        setTimeout(() => setLiveBanner(''), 6000);
      } catch {}
    });

    return () => {
      es.close();
    };
  }, []);

  async function handleMarkRead(id: string) {
    await adminApi.markNotificationRead(id).catch(() => {});
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, status: 'read' } : n)));
    setUnreadCount((c) => Math.max(0, c - 1));
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
          <img src="/images/dodo-logo.svg" alt="Đô Đô POS" className="h-9 w-9 rounded-full border border-red-200 bg-red-50 p-1" />
          <div>
            <div className="text-base font-extrabold text-slate-900">
              ĐÔ ĐÔ <span className="text-red-600">POS</span>
            </div>
            <div className="text-[11px] text-slate-500">Cổng Quản Trị &amp; Pha Chế</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-100 p-4">
          {isAdmin && (
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 transition hover:border-red-500 hover:text-red-600"
            >
              <Store className="h-4 w-4" />
              Xem Cửa Hàng
            </a>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2 text-xs font-bold text-white transition hover:bg-red-600"
          >
            <LogOut className="h-4 w-4" />
            Đăng Xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-3 backdrop-blur">
          <div className="text-sm text-slate-500">
            Xin chào, <strong className="text-slate-900">{user?.fullName}</strong>{' '}
            <span className="ml-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-600">
              {user?.position || user?.role}
            </span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className="relative flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-red-400"
            >
              <Bell className="h-4 w-4 text-red-600" />
              <span>Thông báo</span>
              {unreadCount > 0 && (
                <span className="rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                <div className="bg-slate-900 px-4 py-2.5 text-xs font-bold text-white">
                  Thông báo chuyển khoản VietQR (SSE)
                </div>
                <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">Chưa có thông báo mới.</div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 text-xs ${n.status === 'unread' ? 'bg-amber-50/70' : 'bg-white'}`}
                      >
                        <div className="flex items-center justify-between font-bold text-slate-900">
                          <span>#{n.orderId} — {formatVnd(n.amount)}</span>
                          {n.status === 'unread' && (
                            <button
                              type="button"
                              onClick={() => handleMarkRead(n.id)}
                              className="text-[11px] font-bold text-red-600 hover:underline"
                            >
                              Đã đọc
                            </button>
                          )}
                        </div>
                        <div className="mt-0.5 text-slate-600">{n.customerName} • {n.note}</div>
                        <div className="mt-0.5 text-[10px] text-slate-400">{formatDateTime(n.createdAt)}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {liveBanner && (
          <div className="mx-6 mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900 shadow-sm">
            {liveBanner}
          </div>
        )}

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
