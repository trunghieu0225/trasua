/**
 * Realtime Server-Sent Events (SSE) Hub
 * Đẩy sự kiện tức thì (đơn hàng mới, chuyển khoản VietQR, cập nhật trạng thái, tin nhắn chat)
 * từ Backend tới các trình duyệt Admin/Client đang mở kết nối.
 */

const clients = new Set();

function subscribe(req, res) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');

  if (typeof res.flushHeaders === 'function') {
    res.flushHeaders();
  }

  clients.add(res);

  // Gửi sự kiện kết nối ban đầu
  try {
    res.write(`event: connected\ndata: ${JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() })}\n\n`);
  } catch (err) {
    clients.delete(res);
    return;
  }

  // Heartbeat mỗi 25s để giữ kết nối không bị proxy/browser tự ngắt
  const heartbeatTimer = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch (err) {
      clearInterval(heartbeatTimer);
      clients.delete(res);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeatTimer);
    clients.delete(res);
  });
}

function broadcast(eventName, payload) {
  const serialized = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const clientRes of clients) {
    try {
      clientRes.write(serialized);
    } catch (err) {
      clients.delete(clientRes);
    }
  }
}

function getClientCount() {
  return clients.size;
}

module.exports = {
  subscribe,
  broadcast,
  getClientCount
};
