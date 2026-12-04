const express = require('express');
const { getTags } = require('../controllers/tagController');

const router = express.Router();

// GET /api/tags
router.get('/', getTags);

module.exports = router;
