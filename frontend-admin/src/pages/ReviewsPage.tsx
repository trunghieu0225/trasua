import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api';
import { formatDateTime } from '../lib/format';
import type { ReviewItem } from '../lib/types';

export function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [replies, setReplies] = useState<Record<number, string>>({});

  async function loadAll() {
    const res = await adminApi.getReviews().catch(() => ({ data: [] as ReviewItem[] }));
    setReviews(res.data || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-slate-900">⭐ Quản Lý Đánh Giá &amp; Phản Hồi</h1>

      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-slate-900">{r.ho_ten}</span> •{' '}
                <span className="text-xs font-semibold text-red-600">{r.ten_san_pham}</span>
                <span className="ml-2 text-xs text-amber-500">{'★'.repeat(r.so_sao)}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">{formatDateTime(r.ngay_tao)}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await adminApi.toggleReviewVisibility(r.id);
                    await loadAll();
                  }}
                  className={`rounded-lg px-2.5 py-1 font-bold ${r.trang_thai_hien_thi ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}
                >
                  {r.trang_thai_hien_thi ? 'Đang hiện' : 'Đang ẩn'}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await adminApi.deleteReview(r.id);
                    await loadAll();
                  }}
                  className="font-bold text-rose-600"
                >
                  Xóa
                </button>
              </div>
            </div>

            <p className="mt-2 text-sm text-slate-700">{r.noi_dung}</p>

            {r.phan_hoi_admin && (
              <div className="mt-2 rounded-xl bg-amber-50 p-3 text-xs text-slate-700">
                <strong>Phản hồi Admin:</strong> {r.phan_hoi_admin}
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <input
                value={replies[r.id] || ''}
                onChange={(e) => setReplies((prev) => ({ ...prev, [r.id]: e.target.value }))}
                placeholder="Viết phản hồi của quán..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!replies[r.id]?.trim()) return;
                  await adminApi.replyReview(r.id, replies[r.id]);
                  setReplies((prev) => ({ ...prev, [r.id]: '' }));
                  await loadAll();
                }}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-red-600"
              >
                Trả lời
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
