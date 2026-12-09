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

let fallbackMessages = [
  {
    id: 'MSG-1',
    sessionId: 'general',
    sender: 'bot',
    senderName: 'Trợ Lý Đô Đô 🧋',
    message: 'Xin chào bạn! Trà Sữa ĐÔ ĐÔ hân hạnh phục vụ. Bạn có thể hỏi về các món trà sữa đặc sắc, ưu đãi hôm nay hoặc nhờ hỗ trợ đơn hàng nhé!',
    createdAt: new Date().toISOString()
  }
];

function mapMessageRow(r) {
  return {
    id: r.ma_tin_nhan,
    dbId: r.id,
    sessionId: r.session_id,
    sender: r.nguoi_gui,
    senderName: r.ten_nguoi_gui,
    message: r.noi_dung,
    createdAt: r.ngay_tao instanceof Date ? r.ngay_tao.toISOString() : r.ngay_tao
  };
}

function generateAutoReply(messageText) {
  const textLower = String(messageText || '').toLowerCase();
  if (textLower.includes('menu') || textLower.includes('món') || textLower.includes('uống gì') || textLower.includes('ngon')) {
    return 'Hôm nay quán gợi ý bạn thử dòng Mochi Kéo Dài best-seller: Trà Sữa Tiramisu Mochi hoặc Hồng Trà Sữa Nướng nha, đang có giá cực ưu đãi đồng giá 25k đấy ạ! 🍡';
  }
  if (textLower.includes('đơn') || textLower.includes('giao') || textLower.includes('ts-') || textLower.includes('ở đâu')) {
    return 'Để kiểm tra đơn hàng nhanh nhất, bạn có thể vào mục "Tra Cứu Đơn" trên thanh menu và nhập mã đơn hoặc Số điện thoại đặt hàng nhé! 🛵';
  }
  if (textLower.includes('voucher') || textLower.includes('khuyến mãi') || textLower.includes('giảm giá')) {
    return 'Mã hot hôm nay: Nhập "BANMOI10" để được giảm 10% cho đơn từ 50k, hoặc vào mục "🎁 Vòng Quay" ở đầu trang để quay thưởng nhận mã giảm tới 20k nhé! 🎟️';
  }
  return 'Dạ Trà Sữa Đô Đô đã nhận được tin nhắn của bạn! Nhân viên sẽ phản hồi bạn trong giây lát nhé ạ 🥰';
}

const messageService = {
  async listMessages(sessionId = 'general') {
    const targetSession = sessionId || 'general';
    try {
      const [rows] = await pool.query(
        `SELECT * FROM TIN_NHAN_CHAT WHERE session_id = ? OR session_id = 'general' ORDER BY id ASC`,
        [targetSession]
      );
      return rows.map(mapMessageRow);
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      return fallbackMessages.filter(m => m.sessionId === targetSession || m.sessionId === 'general');
    }
  },

  async sendMessage(payload = {}) {
    const { sessionId, sender, senderName, message, text } = payload;
    const rawMsg = message || text;
    if (!rawMsg || !String(rawMsg).trim()) {
      const err = new Error('Tin nhắn không được để trống');
      err.statusCode = 400;
      throw err;
    }

    const userMsg = {
      id: 'MSG-' + Date.now(),
      sessionId: sessionId || 'general',
      sender: sender || 'customer',
      senderName: senderName || 'Khách Hàng',
      message: String(rawMsg).trim(),
      createdAt: new Date().toISOString()
    };

    let autoReply = null;
    if (userMsg.sender === 'customer') {
      autoReply = {
        id: 'MSG-' + (Date.now() + 1),
        sessionId: userMsg.sessionId,
        sender: 'bot',
        senderName: 'Trợ Lý Đô Đô 🧋',
        message: generateAutoReply(userMsg.message),
        createdAt: new Date(Date.now() + 500).toISOString()
      };
    }

    try {
      await pool.query(
        `INSERT INTO TIN_NHAN_CHAT (ma_tin_nhan, session_id, nguoi_gui, ten_nguoi_gui, noi_dung)
         VALUES (?, ?, ?, ?, ?)`,
        [userMsg.id, userMsg.sessionId, userMsg.sender, userMsg.senderName, userMsg.message]
      );

      if (autoReply) {
        await pool.query(
          `INSERT INTO TIN_NHAN_CHAT (ma_tin_nhan, session_id, nguoi_gui, ten_nguoi_gui, noi_dung)
           VALUES (?, ?, ?, ?, ?)`,
          [autoReply.id, autoReply.sessionId, autoReply.sender, autoReply.senderName, autoReply.message]
        );
      }
    } catch (err) {
      if (!isDbFallback(err)) throw err;
      fallbackMessages.push(userMsg);
      if (autoReply) fallbackMessages.push(autoReply);
    }

    sseHub.broadcast('chat:message', { userMsg, autoReply });

    return { userMsg, autoReply };
  }
};

module.exports = messageService;
