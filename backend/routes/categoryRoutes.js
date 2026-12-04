const express = require('express');
const { getCategories, getCategoryPosts } = require('../controllers/categoryController');

const router = express.Router();

// GET /api/categories
router.get('/', getCategories);

// GET /api/categories/:slug/posts
router.get('/:slug/posts', getCategoryPosts);

module.exports = router;
