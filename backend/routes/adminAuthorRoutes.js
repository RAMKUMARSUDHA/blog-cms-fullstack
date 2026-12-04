const express = require('express');
const { body } = require('express-validator');
const {
  getAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} = require('../controllers/authorController');
const { protect, authorizeAdmin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(protect, authorizeAdmin);

// GET /api/admin/authors
router.get('/', getAuthors);

// POST /api/admin/authors
router.post(
  '/',
  [body('name').trim().notEmpty().withMessage('Author name is required'), validate],
  createAuthor
);

// PUT /api/admin/authors/:id
router.put('/:id', updateAuthor);

// DELETE /api/admin/authors/:id
router.delete('/:id', deleteAuthor);

module.exports = router;
