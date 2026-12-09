const express = require('express');
const router = express.Router();
const {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  toggleStaffStatus,
  deleteStaff
} = require('../controllers/staffController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');
const { asyncHandler } = require('../middlewares/errorMiddleware');

router.get('/', authenticate, requireRole('admin', 'staff'), asyncHandler(getAllStaff));
router.get('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(getStaffById));
router.post('/', authenticate, requireRole('admin'), asyncHandler(createStaff));
router.put('/:id', authenticate, requireRole('admin'), asyncHandler(updateStaff));
router.put('/:id/toggle-status', authenticate, requireRole('admin'), asyncHandler(toggleStaffStatus));
router.delete('/:id', authenticate, requireRole('admin'), asyncHandler(deleteStaff));

module.exports = router;
