import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { adminApi } from '../lib/api';
import { formatVnd } from '../lib/format';
import { useAuth } from '../context/AuthContext';
import type { StaffMember, StaffTask } from '../lib/types';

export function StaffPage() {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState<'tasks' | 'staff'>('tasks');
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [tasks, setTasks] = useState<StaffTask[]>([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, inProgress: 0, pending: 0 });

  const [taskTitle, setTaskTitle] = useState('');
  const [taskStaff, setTaskStaff] = useState('Trần Văn Pha Chế');
  const [taskShift, setTaskShift] = useState('Ca Sáng (07:00 - 12:00)');

  const [newName, setNewName] = useState('');
  const [newUser, setNewUser] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newRole, setNewRole] = useState('Thu Ngân & Bán Hàng');

  async function loadAll() {
    const [sRes, tRes] = await Promise.all([
      adminApi.getStaff().catch(() => ({ data: [] as StaffMember[] })),
      adminApi.getTasks().catch(() => ({ stats: { total: 0, completed: 0, inProgress: 0, pending: 0 }, data: [] as StaffTask[] })),
    ]);
    setStaff(sRes.data || []);
    setTasks(tRes.data || []);
    if (tRes.stats) setStats(tRes.stats);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleAddTask(e: FormEvent) {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    await adminApi.createTask({ title: taskTitle.trim(), staffName: taskStaff, shift: taskShift, priority: 'cao' });
    setTaskTitle('');
    await loadAll();
  }

  async function handleAddStaff(e: FormEvent) {
    e.preventDefault();
    await adminApi.createStaff({
      ho_ten: newName,
      ten_dang_nhap: newUser,
      so_dien_thoai: newPhone,
      chuc_vu: newRole,
      mat_khau: '123456',
    });
    setNewName('');
    setNewUser('');
    setNewPhone('');
    await loadAll();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">💼 Nhân Viên &amp; Phân Công Nhiệm Vụ</h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => setTab('tasks')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'tasks' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}>
            Nhiệm vụ ({stats.total})
          </button>
          <button type="button" onClick={() => setTab('staff')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'staff' ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white'}`}>
            Nhân sự ({staff.length})
          </button>
        </div>
      </div>

      {tab === 'tasks' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-white p-3 text-center shadow-sm"><div className="text-xs text-slate-500">Tổng việc</div><div className="text-xl font-extrabold">{stats.total}</div></div>
            <div className="rounded-xl bg-emerald-50 p-3 text-center"><div className="text-xs text-emerald-700">Hoàn thành</div><div className="text-xl font-extrabold text-emerald-700">{stats.completed}</div></div>
            <div className="rounded-xl bg-amber-50 p-3 text-center"><div className="text-xs text-amber-700">Đang làm</div><div className="text-xl font-extrabold text-amber-700">{stats.inProgress}</div></div>
            <div className="rounded-xl bg-slate-100 p-3 text-center"><div className="text-xs text-slate-600">Chưa làm</div><div className="text-xl font-extrabold">{stats.pending}</div></div>
          </div>

          {isAdmin && (
            <form onSubmit={handleAddTask} className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-4">
              <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Tên nhiệm vụ mới..." className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
              <input value={taskStaff} onChange={(e) => setTaskStaff(e.target.value)} placeholder="Nhân viên" className="w-44 rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <input value={taskShift} onChange={(e) => setTaskShift(e.target.value)} placeholder="Ca làm" className="w-44 rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">+ Giao việc</button>
            </form>
          )}

          <div className="space-y-2.5">
            {tasks.map((t) => (
              <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <div className="font-bold text-slate-900">{t.title}</div>
                  <div className="text-xs text-slate-500">{t.staffName} • {t.shift} • Hạn {t.deadline}</div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={t.status}
                    onChange={async (e) => {
                      await adminApi.updateTaskStatus(t.id, e.target.value);
                      await loadAll();
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold"
                  >
                    <option value="chua_lam">Chưa làm</option>
                    <option value="dang_lam">Đang làm</option>
                    <option value="hoan_thanh">Hoàn thành</option>
                  </select>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={async () => {
                        await adminApi.deleteTask(t.id);
                        await loadAll();
                      }}
                      className="text-xs font-bold text-rose-600"
                    >
                      Xóa
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {isAdmin && (
            <form onSubmit={handleAddStaff} className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-5">
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Họ tên *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
              <input value={newUser} onChange={(e) => setNewUser(e.target.value)} placeholder="Username *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
              <input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="Số điện thoại *" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
              <input value={newRole} onChange={(e) => setNewRole(e.target.value)} placeholder="Chức vụ" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">+ Thêm NV</button>
            </form>
          )}

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Mã NV</th>
                  <th className="px-4 py-3">Họ tên</th>
                  <th className="px-4 py-3">Chức vụ</th>
                  <th className="px-4 py-3">SĐT</th>
                  <th className="px-4 py-3">Lương cơ bản</th>
                  {isAdmin && <th className="px-4 py-3 text-right">Thao tác</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {staff.map((nv) => (
                  <tr key={nv.id}>
                    <td className="px-4 py-3 font-bold text-slate-500">{nv.ma_nhan_vien}</td>
                    <td className="px-4 py-3 font-bold text-slate-900">{nv.ho_ten}</td>
                    <td className="px-4 py-3 text-xs">{nv.chuc_vu}</td>
                    <td className="px-4 py-3">{nv.so_dien_thoai}</td>
                    <td className="px-4 py-3 font-bold text-red-600">{formatVnd(nv.luong_co_ban)}</td>
                    {isAdmin && (
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await adminApi.toggleStaffStatus(nv.id);
                            await loadAll();
                          }}
                          className="text-xs font-bold text-sky-600"
                        >
                          {nv.trang_thai_tai_khoan === 'tam_khoa' ? 'Mở khóa' : 'Khóa'}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await adminApi.deleteStaff(nv.id);
                            await loadAll();
                          }}
                          className="text-xs font-bold text-rose-600"
                        >
                          Xóa
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
