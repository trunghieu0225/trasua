const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { authenticate, optionalAuthenticate, requireRole } = require('../middlewares/authMiddleware');
const { asyncHandler } = require('../middlewares/errorMiddleware');

router.get('/', authenticate, requireRole('admin', 'staff'), asyncHandler(customerController.getAllCustomers));
router.post('/', authenticate, requireRole('admin', 'staff'), asyncHandler(customerController.createCustomer));
router.get('/profile/:accountId', optionalAuthenticate, asyncHandler(customerController.getCustomerProfile));
router.put('/:id/points', authenticate, requireRole('admin', 'staff'), asyncHandler(customerController.updateCustomerPoints));
router.put('/:id/toggle-lock', authenticate, requireRole('admin', 'staff'), asyncHandler(customerController.toggleLock));
router.put('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(customerController.updateCustomer));
router.delete('/:id', authenticate, requireRole('admin', 'staff'), asyncHandler(customerController.deleteCustomer));

module.exports = router;
