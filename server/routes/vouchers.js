const express = require('express');
const router = express.Router();
const voucherController = require('../controllers/voucherController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

router.get('/', voucherController.getAllVouchers);
router.post('/apply', voucherController.applyVoucher);
router.post('/check', voucherController.applyVoucher);
router.post('/', authenticate, requireRole('admin'), voucherController.createVoucher);
router.put('/:id', authenticate, requireRole('admin'), voucherController.updateVoucher);
router.delete('/:id', authenticate, requireRole('admin'), voucherController.deleteVoucher);

module.exports = router;
