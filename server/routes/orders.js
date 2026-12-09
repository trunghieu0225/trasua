const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticate, optionalAuthenticate, requireRole } = require('../middlewares/authMiddleware');
const { asyncHandler } = require('../middlewares/errorMiddleware');

function authorizeOrderStatusUpdate(req, res, next) {
  const raw = String(req.body?.status || req.body?.orderStatus || '').trim().toLowerCase();
  const isCancelOnly = (raw === 'cancelled' || raw === 'da_huy') && !req.body?.paymentStatus;
  if (isCancelOnly) {
    return next();
  }
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Yêu cầu đăng nhập (Thiếu JWT token xác thực)!' });
  }
  if (!['admin', 'staff'].includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'Bạn không có quyền cập nhật trạng thái đơn hàng này!' });
  }
  return next();
}

// GET /api/orders
router.get('/', authenticate, requireRole('admin', 'staff'), asyncHandler(orderController.getAll));

// GET /api/orders/customer/:phone - Lấy toàn bộ đơn hàng theo SĐT
router.get('/customer/:phone', asyncHandler(orderController.getByPhone));

// GET /api/orders/:id -> Tra cứu 1 đơn hàng theo mã đơn hoặc SĐT
router.get('/:id', asyncHandler(orderController.getById));

// POST /api/orders
router.post('/', optionalAuthenticate, asyncHandler(orderController.create));

// PUT /api/orders/:id/status
router.put('/:id/status', optionalAuthenticate, authorizeOrderStatusUpdate, asyncHandler(orderController.updateStatus));

// PUT /api/orders/:id
router.put('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(orderController.update));

// DELETE /api/orders/:id
router.delete('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(orderController.delete));

module.exports = router;
