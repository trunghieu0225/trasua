const { pool } = require('../config/db');
const sseHub = require('../realtime/sseHub');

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

let fallbackComplaints = [
  {
    id: 'KN-1001',
    orderId: 'TS-8492',
    customerName: 'Nguyễn Thùy Linh',
    phone: '0912345678',
    category: 'chat_luong',
    content: 'Ly Trà Sữa Mochi hôm qua quán quên cho topping dừa nướng dù em đã chọn thêm.',
    status: 'pending',
    response: '',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString()
  },
  {
    id: 'KN-1002',
    orderId: 'TS-7721',
    customerName: 'Hoàng Anh Tuấn',
    phone: '0988776655',
    category: 'giao_hang',
    content: 'Shipper giao hơi trễ 15 phút do trời mưa, nhưng trà sữa vẫn giữ lạnh tốt.',
    status: 'resolved',
    response: 'Quán đã gọi điện xin lỗi và gửi tặng voucher 20k cho anh Tuấn.',
    createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString()
  }
];

function mapComplaintRow(r) {
  return {
    id: r.ma_khieu_nai,
    dbId: r.id,
    orderId: r.ma_hoa_don || 'Vãng lai',
    customerName: r.ten_khach_hang || 'Khách Hàng',
    phone: r.so_dien_thoai || '',
    category: r.loai_khieu_nai || 'chat_luong',
    content: r.noi_dung,
    status: r.trang_thai || 'pending',
    response: r.phan_hoi || '',
    createdAt: r.ngay_tao instanceof Date ? r.ngay_tao.toISOString() : r.ngay_tao
  };
}

const complaintService = {
  async listComplaints() {
    try {
      const [rows] = await pool.query(`SELECT * FROM KHIEU_NAI ORDER BY id DESC`);
      return rows.map(mapComplaintRow);
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      return fallbackComplaints;
    }
  },

  async createComplaint(payload = {}) {
    const { orderId, customerName, phone, category, content } = payload;
    if (!content || !String(content).trim()) {
      const err = new Error('Vui lòng nhập nội dung khiếu nại!');
      err.statusCode = 400;
      throw err;
    }

    const newComplaint = {
      id: 'KN-' + (Date.now() % 100000),
      orderId: orderId || 'Vãng lai',
      customerName: customerName || 'Khách Hàng',
      phone: phone || '',
      category: category || 'chat_luong',
      content: String(content).trim(),
      status: 'pending',
      response: '',
      createdAt: new Date().toISOString()
    };

    try {
      const [result] = await pool.query(
        `INSERT INTO KHIEU_NAI
         (ma_khieu_nai, ma_hoa_don, ten_khach_hang, so_dien_thoai, loai_khieu_nai, noi_dung, trang_thai, phan_hoi)
         VALUES (?, ?, ?, ?, ?, ?, 'pending', '')`,
        [
          newComplaint.id,
          newComplaint.orderId,
          newComplaint.customerName,
          newComplaint.phone,
          newComplaint.category,
          newComplaint.content
        ]
      );
      newComplaint.dbId = result.insertId;
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      fallbackComplaints.unshift(newComplaint);
    }

    sseHub.broadcast('complaint:new', newComplaint);

    return newComplaint;
  },

  async resolveComplaint(id, responseText) {
    const finalResponse = responseText || 'Đã liên hệ khách hàng và giải quyết thỏa đáng.';
    const isNum = /^\d+$/.test(String(id));
    const numId = isNum ? parseInt(id, 10) : -1;

    try {
      const [rows] = await pool.query(
        `SELECT * FROM KHIEU_NAI WHERE ma_khieu_nai = ? OR ma_khieu_nai = ? OR id = ? LIMIT 1`,
        [id, `KN-${id}`, numId]
      );
      if (rows.length === 0) return null;

      await pool.query(
        `UPDATE KHIEU_NAI SET trang_thai = 'resolved', phan_hoi = ? WHERE id = ?`,
        [finalResponse, rows[0].id]
      );

      return mapComplaintRow({ ...rows[0], trang_thai: 'resolved', phan_hoi: finalResponse });
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      const complaint = fallbackComplaints.find(
        c => String(c.id) === String(id) || String(c.id) === `KN-${id}` || (c.id && c.id.endsWith(id))
      );
      if (!complaint) return null;
      complaint.status = 'resolved';
      complaint.response = finalResponse;
      return complaint;
    }
  }
};

module.exports = complaintService;
