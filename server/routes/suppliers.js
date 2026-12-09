const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

router.get('/', authenticate, requireRole('admin', 'staff'), supplierController.getAllSuppliers);
router.post('/', authenticate, requireRole('admin'), supplierController.createSupplier);
router.put('/:id', authenticate, requireRole('admin'), supplierController.updateSupplier);
router.delete('/:id', authenticate, requireRole('admin'), supplierController.deleteSupplier);

module.exports = router;
