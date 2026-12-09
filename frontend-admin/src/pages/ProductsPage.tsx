import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { adminApi } from '../lib/api';
import { formatVnd } from '../lib/format';
import type { Product, Topping } from '../lib/types';

export function ProductsPage() {
  const [tab, setTab] = useState<'products' | 'toppings'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [toppings, setToppings] = useState<Topping[]>([]);
  const [showProdModal, setShowProdModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('tra-sua');
  const [price, setPrice] = useState(25000);
  const [stockQty, setStockQty] = useState(100);
  const [description, setDescription] = useState('');

  const [topName, setTopName] = useState('');
  const [topPrice, setTopPrice] = useState(5000);

  async function loadAll() {
    const [pRes, tRes] = await Promise.all([adminApi.getProducts(), adminApi.getToppings()]);
    setProducts(pRes.data || []);
    setToppings(tRes.data || []);
  }

  useEffect(() => {
    loadAll().catch(() => {});
  }, []);

  function openNewProduct() {
    setEditingId(null);
    setSku(`TS-${Math.floor(100 + Math.random() * 900)}`);
    setName('');
    setCategory('tra-sua');
    setPrice(25000);
    setStockQty(100);
    setDescription('');
    setShowProdModal(true);
  }

  function openEditProduct(p: Product) {
    setEditingId(p.id);
    setSku(p.id);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price);
    setStockQty(p.stockQty);
    setDescription(p.description);
    setShowProdModal(true);
  }

  async function handleSaveProduct(e: FormEvent) {
    e.preventDefault();
    if (editingId) {
      await adminApi.updateProduct(editingId, { name, category, price, stockQty, description });
    } else {
      await adminApi.createProduct({ sku, name, category, price, stockQty, description });
    }
    setShowProdModal(false);
    await loadAll();
  }

  async function handleAddTopping(e: FormEvent) {
    e.preventDefault();
    if (!topName.trim()) return;
    await adminApi.createTopping({ name: topName.trim(), price: topPrice, inStock: true });
    setTopName('');
    await loadAll();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">🧋 Quản Lý Sản Phẩm &amp; Topping</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('products')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'products' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}
          >
            Sản phẩm ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('toppings')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'toppings' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}
          >
            Topping ({toppings.length})
          </button>
          {tab === 'products' && (
            <button type="button" onClick={openNewProduct} className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">
              + Thêm món
            </button>
          )}
        </div>
      </div>

      {tab === 'products' ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Tên món</th>
                <th className="px-4 py-3">Series</th>
                <th className="px-4 py-3">Giá</th>
                <th className="px-4 py-3">Tồn kho</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-bold text-slate-500">{p.id}</td>
                  <td className="px-4 py-3 font-bold text-slate-900">{p.name}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{p.category}</td>
                  <td className="px-4 py-3 font-bold text-red-600">{formatVnd(p.price)}</td>
                  <td className="px-4 py-3">{p.stockQty}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button type="button" onClick={() => openEditProduct(p)} className="text-xs font-bold text-sky-600 hover:underline">
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminApi.deleteProduct(p.id);
                        await loadAll();
                      }}
                      className="text-xs font-bold text-rose-600 hover:underline"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          <form onSubmit={handleAddTopping} className="flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <input
              value={topName}
              onChange={(e) => setTopName(e.target.value)}
              placeholder="Tên topping mới..."
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
              required
            />
            <input
              type="number"
              value={topPrice}
              onChange={(e) => setTopPrice(Number(e.target.value))}
              className="w-32 rounded-xl border border-slate-200 px-3 py-2 text-sm"
              required
            />
            <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">
              + Thêm topping
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {toppings.map((t) => (
              <div key={t.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs font-bold text-red-600">{formatVnd(t.price)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await adminApi.updateTopping(t.id, { name: t.name, price: t.price, inStock: !t.inStock });
                      await loadAll();
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold ${t.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}
                  >
                    {t.inStock ? 'Còn' : 'Hết'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminApi.deleteTopping(t.id);
                      await loadAll();
                    }}
                    className="text-xs font-bold text-rose-600"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showProdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={handleSaveProduct} className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-extrabold">{editingId ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
            <input value={sku} onChange={(e) => setSku(e.target.value)} disabled={!!editingId} placeholder="Mã SKU" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên đồ uống" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
              <option value="mochi">Series Mochi Kéo Dài</option>
              <option value="tiramisu">Series Tiramisu</option>
              <option value="tra-sua">Trà Sữa Đô Đô</option>
              <option value="cookies">Cookies</option>
              <option value="tra-trai-cay">Trà Hoa Quả</option>
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="Giá bán" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
              <input type="number" value={stockQty} onChange={(e) => setStockQty(Number(e.target.value))} placeholder="Tồn kho" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
            </div>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Mô tả" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowProdModal(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">
                Hủy
              </button>
              <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">
                Lưu món
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
