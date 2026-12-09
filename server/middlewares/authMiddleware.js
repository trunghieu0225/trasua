const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'teajoy_secret_key_2026';

/**
 * Trích xuất Bearer token từ header Authorization.
 */
function extractBearerToken(req) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string') return null;
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') return null;
  return parts[1].trim() || null;
}

/**
 * Middleware bắt buộc xác thực JWT.
 */
function authenticate(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Yêu cầu đăng nhập (Thiếu JWT token xác thực)!'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn!'
    });
  }
}

/**
 * Middleware xác thực tùy chọn (không chặn khách vãng lai, nhưng gắn req.user nếu có token hợp lệ).
 */
function optionalAuthenticate(req, res, next) {
  const token = extractBearerToken(req);
  if (token) {
    try {
      req.user = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      req.user = null;
    }
  }
  return next();
}

/**
 * Middleware phân quyền theo vai trò (RBAC).
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Chưa xác thực người dùng!'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền thực hiện thao tác này!'
      });
    }

    return next();
  };
}

module.exports = {
  JWT_SECRET,
  authenticate,
  optionalAuthenticate,
  requireRole
};
