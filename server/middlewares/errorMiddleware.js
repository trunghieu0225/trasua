/**
 * Wrapper bắt lỗi async cho Express 4 routes để đưa về errorHandler tập trung.
 */
function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    return Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Middleware xử lý 404 cho các endpoint API không tồn tại.
 */
function notFoundHandler(req, res, next) {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy endpoint API: ${req.method} ${req.originalUrl}`
    });
  }
  return next();
}

/**
 * Middleware bắt lỗi tập trung toàn hệ thống.
 */
function errorHandler(err, req, res, next) {
  console.error('❌ [Unhandled Error]:', err);
  if (res.headersSent) {
    return next(err);
  }
  const statusCode = err.statusCode || err.status || 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Lỗi máy chủ nội bộ'
  });
}

module.exports = {
  asyncHandler,
  notFoundHandler,
  errorHandler
};
