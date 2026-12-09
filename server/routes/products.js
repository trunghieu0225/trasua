const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');
const { asyncHandler } = require('../middlewares/errorMiddleware');

// GET /api/products
router.get('/', asyncHandler(productController.getAll));

// GET /api/products/:id
router.get('/:id', asyncHandler(productController.getById));

// POST /api/products
router.post('/', authenticate, requireRole('admin', 'staff'), asyncHandler(productController.create));

// PUT /api/products/:id
router.put('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(productController.update));

// DELETE /api/products/:id
router.delete('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(productController.delete));

module.exports = router;
