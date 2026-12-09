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

// Bộ nhớ dự phòng khi MySQL offline hoặc chưa chạy migration 002
let fallbackNotifications = [];

function mapNotificationRow(r) {
  return {
    id: r.ma_thong_bao,
    dbId: r.id,
    orderId: r.ma_hoa_don,
    customerName: r.ten_khach_hang,
    customerPhone: r.sdt_khach_hang || '',
    amount: parseFloat(r.so_tien || 0),
    bankName: r.ngan_hang || 'VietinBank (CN Tiên Sơn)',
    accountNumber: r.so_tai_khoan || '0868870869',
    accountName: r.ten_tai_khoan || 'NGO MANH HIEU',
    note: r.noi_dung || '',
    status: r.trang_thai || 'unread',
    createdAt: r.ngay_tao instanceof Date ? r.ngay_tao.toISOString() : r.ngay_tao
  };
}

const notificationService = {
  async listNotifications() {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM THONG_BAO ORDER BY id DESC LIMIT 100`
      );
      const data = rows.map(mapNotificationRow);
      return {
        data,
        count: data.length,
        unreadCount: data.filter(n => n.status === 'unread').length
      };
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      return {
        data: fallbackNotifications,
        count: fallbackNotifications.length,
        unreadCount: fallbackNotifications.filter(n => n.status === 'unread').length
      };
    }
  },

  async createTransferNotification(payload = {}) {
    const {
      orderId,
      customerName,
      customerPhone,
      amount,
      bankName,
      accountNumber,
      accountName,
      note
    } = payload;

    const notif = {
      id: 'NOTIF-' + Date.now(),
      orderId: orderId || 'TS-' + Math.floor(1000 + Math.random() * 9000),
      customerName: customerName || 'Khách Hàng',
      customerPhone: customerPhone || '',
      amount: parseFloat(amount) || 0,
      bankName: bankName || 'VietinBank (CN Tiên Sơn)',
      accountNumber: accountNumber || '0868870869',
      accountName: accountName || 'NGO MANH HIEU',
      note: note || 'Chuyển khoản thanh toán đơn hàng',
      status: 'unread',
      createdAt: new Date().toISOString()
    };

    try {
      const [result] = await pool.query(
        `INSERT INTO THONG_BAO
         (ma_thong_bao, ma_hoa_don, ten_khach_hang, sdt_khach_hang, so_tien, ngan_hang, so_tai_khoan, ten_tai_khoan, noi_dung, trang_thai)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'unread')`,
        [
          notif.id,
          notif.orderId,
          notif.customerName,
          notif.customerPhone,
          notif.amount,
          notif.bankName,
          notif.accountNumber,
          notif.accountName,
          notif.note
        ]
      );
      notif.dbId = result.insertId;
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      fallbackNotifications.unshift(notif);
      if (fallbackNotifications.length > 100) fallbackNotifications.pop();
    }

    // Đẩy thông báo thời gian thực tới Admin/Staff qua SSE
    sseHub.broadcast('notification:new', notif);

    return notif;
  },

  async markAsRead(id) {
    try {
      await pool.query(
        `UPDATE THONG_BAO SET trang_thai = 'read' WHERE ma_thong_bao = ? OR id = ?`,
        [id, /^\d+$/.test(String(id)) ? parseInt(id, 10) : -1]
      );
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      const notif = fallbackNotifications.find(n => n.id === id);
      if (notif) notif.status = 'read';
    }
    return true;
  }
};

module.exports = notificationService;
