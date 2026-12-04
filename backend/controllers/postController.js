const Post = require('../models/Post');
const Category = require('../models/Category');
const Tag = require('../models/Tag');
const Author = require('../models/Author');
const { createSlug } = require('../utils/slugify');
const { calculateReadingTime } = require('../utils/readingTime');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// -----------------------------------------------------------------------------
// PUBLIC CONTROLLERS (Only return published posts)
// -----------------------------------------------------------------------------

/**
 * @route   GET /api/posts
 * @desc    Get published posts with pagination, search, and category/tag filters
 * @access  Public
 */
const getPosts = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 9));
    const skip = (page - 1) * limit;

    const { search, category, tag, sort } = req.query;

    const filter = { status: 'published' };

    // Search query filter
    if (search && search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { excerpt: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    // Category filter by slug or ObjectId
    if (category) {
      if (category.match(/^[0-9a-fA-F]{24}$/)) {
        filter.category = category;
      } else {
        const foundCategory = await Category.findOne({ slug: category });
        if (foundCategory) {
          filter.category = foundCategory._id;
        } else {
          return successResponse(res, [], 'No posts found for category', 200, {
            page,
            limit,
            totalPosts: 0,
            totalPages: 0,
            hasNext: false,
            hasPrev: false,
          });
        }
      }
    }

    // Tag filter by slug or ObjectId
    if (tag) {
      if (tag.match(/^[0-9a-fA-F]{24}$/)) {
        filter.tags = tag;
      } else {
        const foundTag = await Tag.findOne({ slug: tag });
        if (foundTag) {
          filter.tags = foundTag._id;
        } else {
          return successResponse(res, [], 'No posts found for tag', 200, {
            page,
            limit,
            totalPosts: 0,
            totalPages: 0,
            hasNext: false,
            hasPrev: false,
          });
        }
      }
    }

    // Sorting
    let sortOption = { publishedAt: -1 };
    if (sort === 'popular') {
      sortOption = { views: -1, publishedAt: -1 };
    } else if (sort === 'oldest') {
      sortOption = { publishedAt: 1 };
    }

    const [posts, totalPosts] = await Promise.all([
      Post.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .populate('author', 'name slug profileImage bio')
        .populate('category', 'name slug')
        .populate('tags', 'name slug')
        .lean(),
      Post.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalPosts / limit) || 1;

    return successResponse(res, posts, 'Posts retrieved successfully', 200, {
      page,
      limit,
      totalPosts,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/featured
 * @desc    Get featured published posts
 * @access  Public
 */
const getFeaturedPosts = async (req, res, next) => {
  try {
    const limit = Math.min(10, parseInt(req.query.limit, 10) || 4);

    const posts = await Post.find({
      status: 'published',
      isFeatured: true,
    })
      .sort({ publishedAt: -1 })
      .limit(limit)
      .populate('author', 'name slug profileImage')
      .populate('category', 'name slug')
      .populate('tags', 'name slug')
      .lean();

    return successResponse(res, posts, 'Featured posts retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/popular
 * @desc    Get most viewed published posts
 * @access  Public
 */
const getPopularPosts = async (req, res, next) => {
  try {
    const limit = Math.min(10, parseInt(req.query.limit, 10) || 5);

    const posts = await Post.find({ status: 'published' })
      .sort({ views: -1, publishedAt: -1 })
      .limit(limit)
      .populate('author', 'name slug profileImage')
      .populate('category', 'name slug')
      .populate('tags', 'name slug')
      .lean();

    return successResponse(res, posts, 'Popular posts retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/:slug
 * @desc    Get single published post by slug (and atomically increment views)
 * @access  Public
 */
const getPostBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Atomically find and increment views
    const post = await Post.findOneAndUpdate(
      { slug, status: 'published' },
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('author', 'name slug profileImage bio socialLinks')
      .populate('category', 'name slug description')
      .populate('tags', 'name slug');

    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }

    return successResponse(res, post, 'Post retrieved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/:slug/related
 * @desc    Get related posts based on category or tags
 * @access  Public
 */
const getRelatedPosts = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const currentPost = await Post.findOne({ slug, status: 'published' }).select('_id category tags');

    if (!currentPost) {
      return errorResponse(res, 'Post not found', 404);
    }

    const related = await Post.find({
      status: 'published',
      _id: { $ne: currentPost._id },
      $or: [
        { category: currentPost.category },
        { tags: { $in: currentPost.tags } },
      ],
    })
      .sort({ publishedAt: -1 })
      .limit(3)
      .populate('author', 'name slug profileImage')
      .populate('category', 'name slug')
      .lean();

    return successResponse(res, related, 'Related posts retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/:slug/navigation
 * @desc    Get previous and next published posts for navigation
 * @access  Public
 */
const getPostNavigation = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const currentPost = await Post.findOne({ slug, status: 'published' }).select('publishedAt');

    if (!currentPost) {
      return errorResponse(res, 'Post not found', 404);
    }

    const [prevPost, nextPost] = await Promise.all([
      // Previous post: published before currentPost
      Post.findOne({
        status: 'published',
        publishedAt: { $lt: currentPost.publishedAt },
      })
        .sort({ publishedAt: -1 })
        .select('title slug featuredImage')
        .lean(),
      // Next post: published after currentPost
      Post.findOne({
        status: 'published',
        publishedAt: { $gt: currentPost.publishedAt },
      })
        .sort({ publishedAt: 1 })
        .select('title slug featuredImage')
        .lean(),
    ]);

    return successResponse(
      res,
      {
        previous: prevPost || null,
        next: nextPost || null,
      },
      'Post navigation retrieved'
    );
  } catch (error) {
    next(error);
  }
};

// -----------------------------------------------------------------------------
// ADMIN CONTROLLERS
// -----------------------------------------------------------------------------

/**
 * @route   GET /api/admin/posts
 * @desc    Get all posts (all statuses) with filtering & pagination
 * @access  Private/Admin
 */
const getAdminPosts = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const { search, status, category } = req.query;
    const filter = {};

    if (status && ['draft', 'published', 'scheduled'].includes(status)) {
      filter.status = status;
    }

    if (category) {
      filter.category = category;
    }

    if (search && search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { slug: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const [posts, totalPosts] = await Promise.all([
      Post.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('author', 'name slug')
        .populate('category', 'name slug')
        .lean(),
      Post.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalPosts / limit) || 1;

    return successResponse(res, posts, 'Admin posts retrieved', 200, {
      page,
      limit,
      totalPosts,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/posts/:id
 * @desc    Get single post by ID for admin editor
 * @access  Private/Admin
 */
const getAdminPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author')
      .populate('category')
      .populate('tags');

    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }

    return successResponse(res, post, 'Post retrieved for editing');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/posts
 * @desc    Create a new post
 * @access  Private/Admin
 */
const createPost = async (req, res, next) => {
  try {
    const {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      author,
      category,
      tags,
      status,
      isFeatured,
      scheduledAt,
      seoTitle,
      seoDescription,
    } = req.body;

    // Generate unique slug
    let finalSlug = slug ? createSlug(slug) : createSlug(title);
    if (!finalSlug) {
      finalSlug = `post-${Date.now()}`;
    }

    // Check slug collision
    const existing = await Post.findOne({ slug: finalSlug });
    if (existing) {
      finalSlug = `${finalSlug}-${Math.floor(Math.random() * 1000)}`;
    }

    const postStatus = status || 'draft';
    let publishedAt = null;
    let scheduledDate = null;

    if (postStatus === 'published') {
      publishedAt = new Date();
    } else if (postStatus === 'scheduled') {
      if (!scheduledAt) {
        return errorResponse(res, 'Scheduled date and time are required for scheduled posts', 400);
      }
      scheduledDate = new Date(scheduledAt);
      if (isNaN(scheduledDate.getTime())) {
        return errorResponse(res, 'Invalid scheduled date format', 400);
      }
      if (scheduledDate <= new Date()) {
        return errorResponse(res, 'Scheduled date must be in the future', 400);
      }
    }

    const readingTime = calculateReadingTime(content);

    const newPost = await Post.create({
      title,
      slug: finalSlug,
      excerpt,
      content,
      featuredImage: featuredImage || '',
      author,
      category,
      tags: tags || [],
      status: postStatus,
      isFeatured: Boolean(isFeatured),
      scheduledAt: scheduledDate,
      publishedAt,
      readingTime,
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || excerpt,
    });

    const populated = await Post.findById(newPost._id)
      .populate('author', 'name slug')
      .populate('category', 'name slug')
      .populate('tags', 'name slug');

    return successResponse(res, populated, 'Post created successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/posts/:id
 * @desc    Update a post
 * @access  Private/Admin
 */
const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }

    const {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      author,
      category,
      tags,
      status,
      isFeatured,
      scheduledAt,
      seoTitle,
      seoDescription,
    } = req.body;

    if (title) post.title = title;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (content !== undefined) {
      post.content = content;
      post.readingTime = calculateReadingTime(content);
    }
    if (featuredImage !== undefined) post.featuredImage = featuredImage;
    if (author) post.author = author;
    if (category) post.category = category;
    if (tags !== undefined) post.tags = tags;
    if (isFeatured !== undefined) post.isFeatured = Boolean(isFeatured);
    if (seoTitle !== undefined) post.seoTitle = seoTitle;
    if (seoDescription !== undefined) post.seoDescription = seoDescription;

    // Handle slug update if provided and different
    if (slug) {
      const newSlug = createSlug(slug);
      if (newSlug && newSlug !== post.slug) {
        const existing = await Post.findOne({ slug: newSlug, _id: { $ne: post._id } });
        if (existing) {
          return errorResponse(res, 'Slug already in use by another post', 400);
        }
        post.slug = newSlug;
      }
    }

    // Handle status transitions
    if (status && ['draft', 'published', 'scheduled'].includes(status)) {
      post.status = status;
      if (status === 'published' && !post.publishedAt) {
        post.publishedAt = new Date();
        post.scheduledAt = null;
      } else if (status === 'scheduled') {
        if (!scheduledAt) {
          return errorResponse(res, 'Scheduled date is required for scheduled posts', 400);
        }
        const sDate = new Date(scheduledAt);
        if (isNaN(sDate.getTime()) || sDate <= new Date()) {
          return errorResponse(res, 'Scheduled date must be a valid future date', 400);
        }
        post.scheduledAt = sDate;
        post.publishedAt = null;
      } else if (status === 'draft') {
        post.scheduledAt = null;
      }
    }

    await post.save();

    const updated = await Post.findById(post._id)
      .populate('author', 'name slug')
      .populate('category', 'name slug')
      .populate('tags', 'name slug');

    return successResponse(res, updated, 'Post updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/posts/:id
 * @desc    Delete a post
 * @access  Private/Admin
 */
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }
    return successResponse(res, { id: post._id }, 'Post deleted successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/dashboard/stats
 * @desc    Aggregated analytics and stats for admin dashboard
 * @access  Private/Admin
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalPosts,
      publishedPosts,
      draftPosts,
      scheduledPosts,
      viewsAggregate,
      totalCategories,
      totalTags,
      totalAuthors,
      recentPosts,
    ] = await Promise.all([
      Post.countDocuments(),
      Post.countDocuments({ status: 'published' }),
      Post.countDocuments({ status: 'draft' }),
      Post.countDocuments({ status: 'scheduled' }),
      Post.aggregate([
        { $group: { _id: null, totalViews: { $sum: '$views' } } },
      ]),
      Category.countDocuments(),
      Tag.countDocuments(),
      Author.countDocuments(),
      Post.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('author', 'name')
        .populate('category', 'name')
        .select('title slug status views publishedAt createdAt')
        .lean(),
    ]);

    const totalViews = viewsAggregate.length > 0 ? viewsAggregate[0].totalViews : 0;

    return successResponse(
      res,
      {
        totalPosts,
        publishedPosts,
        draftPosts,
        scheduledPosts,
        totalViews,
        totalCategories,
        totalTags,
        totalAuthors,
        recentPosts,
      },
      'Dashboard stats retrieved'
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getFeaturedPosts,
  getPopularPosts,
  getPostBySlug,
  getRelatedPosts,
  getPostNavigation,
  getAdminPosts,
  getAdminPostById,
  createPost,
  updatePost,
  deletePost,
  getDashboardStats,
};
