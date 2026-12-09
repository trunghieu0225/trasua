const express = require('express');
const router = express.Router();
const {
  getDashboardSummary,
  getRevenueChart,
  getTopProducts,
  getCategorySales
} = require('../controllers/reportController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

router.use(authenticate, requireRole('admin', 'staff'));

router.get('/summary', getDashboardSummary);
router.get('/dashboard', getDashboardSummary);
router.get('/revenue', getRevenueChart);
router.get('/revenue-by-day', getRevenueChart);
router.get('/top-products', getTopProducts);
router.get('/categories', getCategorySales);

module.exports = router;
