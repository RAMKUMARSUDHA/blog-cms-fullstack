const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const upload = require('../middleware/uploadMiddleware');
const { protect, authorizeAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/admin/upload
router.post('/', protect, authorizeAdmin, upload.single('image'), uploadImage);

module.exports = router;
