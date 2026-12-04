const express = require('express');
const {
  getPosts,
  getFeaturedPosts,
  getPopularPosts,
  getPostBySlug,
  getRelatedPosts,
  getPostNavigation,
} = require('../controllers/postController');

const router = express.Router();

// GET /api/posts/featured
router.get('/featured', getFeaturedPosts);

// GET /api/posts/popular
router.get('/popular', getPopularPosts);

// GET /api/posts/:slug/related
router.get('/:slug/related', getRelatedPosts);

// GET /api/posts/:slug/navigation
router.get('/:slug/navigation', getPostNavigation);

// GET /api/posts/:slug
router.get('/:slug', getPostBySlug);

// GET /api/posts
router.get('/', getPosts);

module.exports = router;
