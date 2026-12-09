const express = require('express');
const router = express.Router();
const toppingController = require('../controllers/toppingController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

// GET /api/toppings
router.get('/', toppingController.getAll);

// POST /api/toppings
router.post('/', authenticate, requireRole('admin', 'staff'), toppingController.create);

// PUT /api/toppings/:id
router.put('/:id', authenticate, requireRole('admin', 'staff'), toppingController.update);

// DELETE /api/toppings/:id
router.delete('/:id', authenticate, requireRole('admin', 'staff'), toppingController.delete);

module.exports = router;
