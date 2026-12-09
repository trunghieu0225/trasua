/**
 * Middleware ghi log các truy vấn thay đổi dữ liệu (POST, PUT, DELETE) trên /api.
 */
function requestLogger(req, res, next) {
  if (req.path.startsWith('/api') && req.path !== '/api/audit' && req.path !== '/api/health') {
    const time = new Date().toLocaleTimeString('vi-VN');
    if (['POST', 'PUT', 'DELETE'].includes(req.method)) {
      console.log(`📡 [MÁY CHỦ NHẬN LỆNH] [${time}] ${req.method} ${req.originalUrl}`);
    }
  }
  next();
}

module.exports = requestLogger;
