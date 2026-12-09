const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

router.get('/', authenticate, requireRole('admin', 'staff'), complaintController.getAll);
router.post('/', complaintController.create);
router.put('/:id/resolve', authenticate, requireRole('admin', 'staff'), complaintController.resolve);

module.exports = router;
