const express = require('express');
const { body } = require('express-validator');
const {
  getTags,
  createTag,
  updateTag,
  deleteTag,
} = require('../controllers/tagController');
const { protect, authorizeAdmin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(protect, authorizeAdmin);

// GET /api/admin/tags
router.get('/', getTags);

// POST /api/admin/tags
router.post(
  '/',
  [body('name').trim().notEmpty().withMessage('Tag name is required'), validate],
  createTag
);

// PUT /api/admin/tags/:id
router.put('/:id', updateTag);

// DELETE /api/admin/tags/:id
router.delete('/:id', deleteTag);

module.exports = router;
