const express = require('express');
const { body } = require('express-validator');
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const { protect, authorizeAdmin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(protect, authorizeAdmin);

// GET /api/admin/categories
router.get('/', getCategories);

// POST /api/admin/categories
router.post(
  '/',
  [body('name').trim().notEmpty().withMessage('Category name is required'), validate],
  createCategory
);

// PUT /api/admin/categories/:id
router.put('/:id', updateCategory);

// DELETE /api/admin/categories/:id
router.delete('/:id', deleteCategory);

module.exports = router;
