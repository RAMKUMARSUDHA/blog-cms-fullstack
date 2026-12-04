const express = require('express');
const { getAuthors, getAuthorBySlug } = require('../controllers/authorController');

const router = express.Router();

// GET /api/authors
router.get('/', getAuthors);

// GET /api/authors/:slug
router.get('/:slug', getAuthorBySlug);

module.exports = router;
