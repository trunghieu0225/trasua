import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { adminApi } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { Supplier } from '../lib/types';

export function SuppliersPage() {
  const { isAdmin } = useAuth();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [materials, setMaterials] = useState('');

  async function loadAll() {
    const res = await adminApi.getSuppliers().catch(() => ({ data: [] as Supplier[] }));
    setSuppliers(res.data || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    await adminApi.createSupplier({
      ten_nha_cung_cap: name,
      so_dien_thoai: phone,
      dia_chi: address,
      danh_muc_nguyen_lieu: materials,
    });
    setName('');
    setPhone('');
    setAddress('');
    setMaterials('');
    await loadAll();
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-slate-900">🚚 Nhà Cung Cấp &amp; Kho Nguyên Liệu</h1>

      {isAdmin && (
        <form onSubmit={handleCreate} className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-5">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên nhà cung cấp *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="SĐT *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Địa chỉ" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          <input value={materials} onChange={(e) => setMaterials(e.target.value)} placeholder="Nguyên liệu cung cấp" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">+ Thêm NCC</button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {suppliers.map((s) => (
          <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold text-red-600">{s.maNcc || s.ma_ncc}</div>
            <h2 className="mt-1 text-base font-extrabold text-slate-900">{s.tenNhaCungCap || s.ten_nha_cung_cap}</h2>
            <p className="mt-1 text-xs text-slate-600">📞 {s.soDienThoai || s.so_dien_thoai}</p>
            <p className="text-xs text-slate-500">📍 {s.diaChi || s.dia_chi}</p>
            <p className="mt-2 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-700">
              {s.danhMucNguyenLieu || s.danh_muc_nguyen_lieu}
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={async () => {
                  await adminApi.deleteSupplier(s.id);
                  await loadAll();
                }}
                className="mt-3 text-xs font-bold text-rose-600 hover:underline"
              >
                Xóa đối tác
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
