const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

router.get('/', authenticate, requireRole('admin', 'staff'), taskController.getAll);
router.post('/', authenticate, requireRole('admin'), taskController.create);
router.put('/:id', authenticate, requireRole('admin', 'staff'), taskController.update);
router.put('/:id/status', authenticate, requireRole('admin', 'staff'), taskController.update);
router.delete('/:id', authenticate, requireRole('admin'), taskController.remove);

module.exports = router;
