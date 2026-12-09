const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');

// POST /api/notifications/transfer
router.post('/transfer', notificationController.createTransfer);

// GET /api/notifications
router.get('/', notificationController.getAll);

// PUT /api/notifications/:id/read
router.put('/:id/read', notificationController.markRead);

module.exports = router;
