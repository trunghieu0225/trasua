const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

// Quản lý đánh giá (Admin / Client)
router.get('/', reviewController.getAllReviews);
router.put('/:id/reply', authenticate, requireRole('admin', 'staff'), reviewController.replyReview);
router.put('/:id/toggle-visibility', authenticate, requireRole('admin', 'staff'), reviewController.toggleReviewVisibility);
router.delete('/:id', authenticate, reviewController.deleteReview);

// Đánh giá sản phẩm (Client)
router.get('/product/:productId', reviewController.getProductReviews);
router.get('/customer/:identifier', reviewController.getCustomerReviews);
router.post('/', reviewController.createReview);
router.put('/:id', authenticate, reviewController.updateReview);

module.exports = router;
