import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { adminApi } from '../lib/api';
import { formatVnd } from '../lib/format';
import { useAuth } from '../context/AuthContext';
import type { PostItem, Voucher } from '../lib/types';

export function MarketingPage() {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState<'vouchers' | 'posts'>('vouchers');
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [posts, setPosts] = useState<PostItem[]>([]);

  const [vCode, setVCode] = useState('');
  const [vType, setVType] = useState('tien_mat');
  const [vValue, setVValue] = useState(15000);
  const [vMin, setVMin] = useState(50000);

  const [pTitle, setPTitle] = useState('');
  const [pSummary, setPSummary] = useState('');

  async function loadAll() {
    const [vRes, pRes] = await Promise.all([
      adminApi.getVouchers().catch(() => ({ data: [] as Voucher[] })),
      adminApi.getPosts().catch(() => ({ data: [] as PostItem[] })),
    ]);
    setVouchers(vRes.data || []);
    setPosts(pRes.data || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleAddVoucher(e: FormEvent) {
    e.preventDefault();
    await adminApi.createVoucher({
      ma_voucher: vCode.trim().toUpperCase(),
      loai_giam: vType,
      gia_tri_giam: vValue,
      don_hang_toi_thieu: vMin,
      mo_ta: `Ưu đãi mã ${vCode.trim().toUpperCase()}`,
    });
    setVCode('');
    await loadAll();
  }

  async function handleAddPost(e: FormEvent) {
    e.preventDefault();
    await adminApi.createPost({ tieu_de: pTitle, tom_tat: pSummary, noi_dung: pSummary });
    setPTitle('');
    setPSummary('');
    await loadAll();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">🎟️ Khuyến Mãi &amp; Truyền Thông</h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => setTab('vouchers')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'vouchers' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}>
            Vouchers ({vouchers.length})
          </button>
          <button type="button" onClick={() => setTab('posts')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'posts' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}>
            Bài viết ({posts.length})
          </button>
        </div>
      </div>

      {tab === 'vouchers' ? (
        <div className="space-y-4">
          {isAdmin && (
            <form onSubmit={handleAddVoucher} className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-5">
              <input value={vCode} onChange={(e) => setVCode(e.target.value)} placeholder="Mã (VD: HE2026) *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm uppercase" required />
              <select value={vType} onChange={(e) => setVType(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm">
                <option value="tien_mat">Giảm tiền mặt (đ)</option>
                <option value="phan_tram">Giảm phần trăm (%)</option>
              </select>
              <input type="number" value={vValue} onChange={(e) => setVValue(Number(e.target.value))} placeholder="Giá trị giảm" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
              <input type="number" value={vMin} onChange={(e) => setVMin(Number(e.target.value))} placeholder="Đơn tối thiểu" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">+ Tạo Voucher</button>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-3">
            {vouchers.map((v) => {
              const code = v.maVoucher || v.ma_voucher || '';
              const type = v.loaiGiam || v.loai_giam || 'tien_mat';
              const val = v.giaTriGiam ?? v.gia_tri_giam ?? 0;
              const min = v.donHangToiThieu ?? v.don_hang_toi_thieu ?? 0;
              return (
                <div key={v.id} className="rounded-2xl border border-dashed border-red-300 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-extrabold text-red-600">{code}</span>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={async () => {
                          await adminApi.deleteVoucher(v.id);
                          await loadAll();
                        }}
                        className="text-xs font-bold text-rose-600"
                      >
                        Xóa
                      </button>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-800">
                    Giảm {type === 'phan_tram' ? `${val}%` : formatVnd(val)}
                  </div>
                  <div className="text-xs text-slate-500">Đơn tối thiểu: {formatVnd(min)}</div>
                  <div className="mt-2 text-xs text-slate-600">{v.moTa || v.mo_ta}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <form onSubmit={handleAddPost} className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
            <input value={pTitle} onChange={(e) => setPTitle(e.target.value)} placeholder="Tiêu đề bài viết *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
            <input value={pSummary} onChange={(e) => setPSummary(e.target.value)} placeholder="Tóm tắt nội dung" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">+ Đăng bài viết</button>
          </form>

          <div className="space-y-3">
            {posts.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <div className="font-bold text-slate-900">{p.tieuDe || p.tieu_de}</div>
                  <div className="text-xs text-slate-500">{p.tomTat || p.tom_tat}</div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await adminApi.deletePost(p.id);
                    await loadAll();
                  }}
                  className="text-xs font-bold text-rose-600"
                >
                  Xóa
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
