const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { authenticate, requireRole } = require('../middlewares/authMiddleware');

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.post('/', authenticate, requireRole('admin', 'staff'), postController.createPost);
router.put('/:id', authenticate, requireRole('admin', 'staff'), postController.updatePost);
router.delete('/:id', authenticate, requireRole('admin', 'staff'), postController.deletePost);

module.exports = router;
