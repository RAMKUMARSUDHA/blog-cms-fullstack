const express = require('express');
const { body } = require('express-validator');
const {
  getAdminPosts,
  getAdminPostById,
  createPost,
  updatePost,
  deletePost,
  getDashboardStats,
} = require('../controllers/postController');
const { protect, authorizeAdmin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

// Apply auth middleware to all admin routes
router.use(protect, authorizeAdmin);

// GET /api/admin/posts/stats
router.get('/stats', getDashboardStats);

// GET /api/admin/posts
router.get('/', getAdminPosts);

// GET /api/admin/posts/:id
router.get('/:id', getAdminPostById);

// POST /api/admin/posts
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('excerpt').trim().notEmpty().withMessage('Excerpt is required'),
    body('content').notEmpty().withMessage('Content is required'),
    body('author').notEmpty().withMessage('Author is required'),
    body('category').notEmpty().withMessage('Category is required'),
    validate,
  ],
  createPost
);

// PUT /api/admin/posts/:id
router.put('/:id', updatePost);

// DELETE /api/admin/posts/:id
router.delete('/:id', deletePost);

module.exports = router;
