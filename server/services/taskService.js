const { pool } = require('../config/db');

const FALLBACK_ERROR_CODES = new Set([
  'ECONNREFUSED',
  'ER_NO_SUCH_TABLE',
  'ER_BAD_DB_ERROR',
  'ER_ACCESS_DENIED_ERROR',
  'PROTOCOL_CONNECTION_LOST',
  'ETIMEDOUT',
  'ENOTFOUND'
]);

function isDbFallback(err) {
  return Boolean(err && FALLBACK_ERROR_CODES.has(err.code));
}

let fallbackTasks = [
  {
    id: 'TASK-101',
    title: 'Ủ cốt trà đen và trà nhài tươi',
    description: 'Nấu 10L trà đen và 5L trà lài chuẩn nhiệt độ 85°C phục vụ ca sáng',
    assignedTo: 'NV-02',
    staffName: 'Trần Văn Pha Chế',
    priority: 'cao',
    shift: 'Ca Sáng (07:00 - 12:00)',
    deadline: '08:00',
    status: 'hoan_thanh',
    createdAt: new Date().toISOString()
  },
  {
    id: 'TASK-102',
    title: 'Nấu trân châu đen & làm Mochi kéo dài',
    description: 'Nấu 3 mẻ trân châu hoàng kim và 2 mẻ mochi dẻo mềm đóng hộp giữ ấm',
    assignedTo: 'NV-02',
    staffName: 'Trần Văn Pha Chế',
    priority: 'cao',
    shift: 'Ca Sáng (07:00 - 12:00)',
    deadline: '08:30',
    status: 'dang_lam',
    createdAt: new Date().toISOString()
  },
  {
    id: 'TASK-103',
    title: 'Kiểm tra tem nhãn và giấy in nhiệt POS 80mm',
    description: 'Lắp cuộn giấy in mới cho quầy thu ngân và máy pha chế',
    assignedTo: 'NV-01',
    staffName: 'Lê Thị Thu Ngân',
    priority: 'trung_binh',
    shift: 'Ca Sáng (07:00 - 12:00)',
    deadline: '09:00',
    status: 'hoan_thanh',
    createdAt: new Date().toISOString()
  },
  {
    id: 'TASK-104',
    title: 'Kiểm kê kho lạnh và lập phiếu nhập sữa',
    description: 'Đối chiếu số lượng sữa thanh trùng DalatMilk và báo quản lý đặt thêm',
    assignedTo: 'NV-01',
    staffName: 'Lê Thị Thu Ngân',
    priority: 'trung_binh',
    shift: 'Ca Chiều (12:00 - 17:00)',
    deadline: '16:00',
    status: 'chua_lam',
    createdAt: new Date().toISOString()
  },
  {
    id: 'TASK-105',
    title: 'Vệ sinh máy dập nắp và bồn rửa quầy bar',
    description: 'Lau chùi máy dập nắp tự động, tháo phễu vệ sinh và lau sàn quầy',
    assignedTo: 'NV-02',
    staffName: 'Trần Văn Pha Chế',
    priority: 'cao',
    shift: 'Ca Tối (17:00 - 22:30)',
    deadline: '22:15',
    status: 'chua_lam',
    createdAt: new Date().toISOString()
  }
];

function mapTaskRow(r) {
  return {
    id: r.ma_nhiem_vu,
    dbId: r.id,
    title: r.tieu_de,
    description: r.mo_ta || '',
    assignedTo: r.ma_nhan_vien || 'NV-02',
    staffName: r.ten_nhan_vien || 'Nhân Viên',
    priority: r.do_uu_tien || 'trung_binh',
    shift: r.ca_lam || 'Ca Sáng (07:00 - 12:00)',
    deadline: r.han_hoan_thanh || '12:00',
    status: r.trang_thai || 'chua_lam',
    createdAt: r.ngay_tao instanceof Date ? r.ngay_tao.toISOString() : r.ngay_tao
  };
}

function buildStats(tasks) {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'hoan_thanh').length,
    inProgress: tasks.filter(t => t.status === 'dang_lam').length,
    pending: tasks.filter(t => t.status === 'chua_lam').length
  };
}

const taskService = {
  async listTasks() {
    try {
      const [rows] = await pool.query(`SELECT * FROM NHIEM_VU_NHAN_VIEN ORDER BY id DESC`);
      const data = rows.map(mapTaskRow);
      return { stats: buildStats(data), data };
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      return { stats: buildStats(fallbackTasks), data: fallbackTasks };
    }
  },

  async createTask(payload = {}) {
    const { title, description, assignedTo, staffName, priority, shift, deadline } = payload;
    if (!title || !String(title).trim()) {
      const err = new Error('Vui lòng nhập tên nhiệm vụ!');
      err.statusCode = 400;
      throw err;
    }

    const newTask = {
      id: 'TASK-' + (Date.now() % 100000),
      title: String(title).trim(),
      description: description || '',
      assignedTo: assignedTo || 'NV-02',
      staffName: staffName || 'Nhân Viên',
      priority: priority || 'trung_binh',
      shift: shift || 'Ca Sáng (07:00 - 12:00)',
      deadline: deadline || '12:00',
      status: 'chua_lam',
      createdAt: new Date().toISOString()
    };

    try {
      const [result] = await pool.query(
        `INSERT INTO NHIEM_VU_NHAN_VIEN
         (ma_nhiem_vu, tieu_de, mo_ta, ma_nhan_vien, ten_nhan_vien, do_uu_tien, ca_lam, han_hoan_thanh, trang_thai)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'chua_lam')`,
        [
          newTask.id,
          newTask.title,
          newTask.description,
          newTask.assignedTo,
          newTask.staffName,
          newTask.priority,
          newTask.shift,
          newTask.deadline
        ]
      );
      newTask.dbId = result.insertId;
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      fallbackTasks.unshift(newTask);
    }

    return newTask;
  },

  async updateTask(id, payload = {}) {
    const { title, description, assignedTo, staffName, priority, shift, deadline, status } = payload;
    const isNum = /^\d+$/.test(String(id));
    const numId = isNum ? parseInt(id, 10) : -1;

    try {
      const [rows] = await pool.query(
        `SELECT * FROM NHIEM_VU_NHAN_VIEN WHERE ma_nhiem_vu = ? OR ma_nhiem_vu = ? OR id = ? LIMIT 1`,
        [id, `TSK-${id}`, numId]
      );
      if (rows.length === 0) {
        return null;
      }

      const existing = rows[0];
      const nextValues = {
        tieu_de: title ? String(title).trim() : existing.tieu_de,
        mo_ta: description !== undefined ? description : existing.mo_ta,
        ma_nhan_vien: assignedTo || existing.ma_nhan_vien,
        ten_nhan_vien: staffName || existing.ten_nhan_vien,
        do_uu_tien: priority || existing.do_uu_tien,
        ca_lam: shift || existing.ca_lam,
        han_hoan_thanh: deadline || existing.han_hoan_thanh,
        trang_thai: status || existing.trang_thai
      };

      await pool.query(
        `UPDATE NHIEM_VU_NHAN_VIEN
         SET tieu_de = ?, mo_ta = ?, ma_nhan_vien = ?, ten_nhan_vien = ?,
             do_uu_tien = ?, ca_lam = ?, han_hoan_thanh = ?, trang_thai = ?
         WHERE id = ?`,
        [
          nextValues.tieu_de,
          nextValues.mo_ta,
          nextValues.ma_nhan_vien,
          nextValues.ten_nhan_vien,
          nextValues.do_uu_tien,
          nextValues.ca_lam,
          nextValues.han_hoan_thanh,
          nextValues.trang_thai,
          existing.id
        ]
      );

      return mapTaskRow({ ...existing, ...nextValues });
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      const task = fallbackTasks.find(
        t => String(t.id) === String(id) || String(t.id) === `TSK-${id}` || (t.id && t.id.endsWith(id))
      );
      if (!task) return null;

      if (title) task.title = String(title).trim();
      if (description !== undefined) task.description = description;
      if (assignedTo) task.assignedTo = assignedTo;
      if (staffName) task.staffName = staffName;
      if (priority) task.priority = priority;
      if (shift) task.shift = shift;
      if (deadline) task.deadline = deadline;
      if (status) task.status = status;
      return task;
    }
  },

  async deleteTask(id) {
    const isNum = /^\d+$/.test(String(id));
    const numId = isNum ? parseInt(id, 10) : -1;

    try {
      const [result] = await pool.query(
        `DELETE FROM NHIEM_VU_NHAN_VIEN WHERE ma_nhiem_vu = ? OR id = ?`,
        [id, numId]
      );
      return result.affectedRows > 0;
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      const idx = fallbackTasks.findIndex(t => t.id === id);
      if (idx === -1) return false;
      fallbackTasks.splice(idx, 1);
      return true;
    }
  }
};

module.exports = taskService;
