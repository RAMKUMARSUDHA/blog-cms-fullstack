const Category = require('../models/Category');
const Post = require('../models/Post');
const { createSlug } = require('../utils/slugify');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @route   GET /api/categories
 * @desc    Get all categories with published post count
 * @access  Public
 */
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 }).lean();

    // Attach published post counts
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const postCount = await Post.countDocuments({
          category: cat._id,
          status: 'published',
        });
        return {
          ...cat,
          postCount,
        };
      })
    );

    return successResponse(res, categoriesWithCount, 'Categories retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/categories/:slug/posts
 * @desc    Get category details and its published posts
 * @access  Public
 */
const getCategoryPosts = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const category = await Category.findOne({ slug });

    if (!category) {
      return errorResponse(res, 'Category not found', 404);
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 9));
    const skip = (page - 1) * limit;

    const filter = {
      category: category._id,
      status: 'published',
    };

    const [posts, totalPosts] = await Promise.all([
      Post.find(filter)
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('author', 'name slug profileImage')
        .populate('category', 'name slug')
        .populate('tags', 'name slug')
        .lean(),
      Post.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalPosts / limit) || 1;

    return successResponse(
      res,
      {
        category,
        posts,
      },
      'Category posts retrieved',
      200,
      {
        page,
        limit,
        totalPosts,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/categories
 * @desc    Create a category
 * @access  Private/Admin
 */
const createCategory = async (req, res, next) => {
  try {
    const { name, slug, description } = req.body;

    if (!name || !name.trim()) {
      return errorResponse(res, 'Category name is required', 400);
    }

    const finalSlug = slug ? createSlug(slug) : createSlug(name);
    const existing = await Category.findOne({
      $or: [{ slug: finalSlug }, { name: name.trim() }],
    });

    if (existing) {
      return errorResponse(res, 'Category name or slug already exists', 400);
    }

    const category = await Category.create({
      name: name.trim(),
      slug: finalSlug,
      description: description || '',
    });

    return successResponse(res, category, 'Category created successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/categories/:id
 * @desc    Update a category
 * @access  Private/Admin
 */
const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug, description } = req.body;

    const category = await Category.findById(id);
    if (!category) {
      return errorResponse(res, 'Category not found', 404);
    }

    if (name) category.name = name.trim();
    if (description !== undefined) category.description = description;

    if (slug) {
      const newSlug = createSlug(slug);
      if (newSlug !== category.slug) {
        const existing = await Category.findOne({ slug: newSlug, _id: { $ne: id } });
        if (existing) {
          return errorResponse(res, 'Slug already taken', 400);
        }
        category.slug = newSlug;
      }
    }

    await category.save();
    return successResponse(res, category, 'Category updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/categories/:id
 * @desc    Delete a category
 * @access  Private/Admin
 */
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) {
      return errorResponse(res, 'Category not found', 404);
    }

    // Check if posts are using this category
    const postsCount = await Post.countDocuments({ category: id });
    if (postsCount > 0) {
      return errorResponse(
        res,
        `Cannot delete category. There are ${postsCount} post(s) associated with this category. Please reassign or delete them first.`,
        400
      );
    }

    await Category.findByIdAndDelete(id);
    return successResponse(res, { id }, 'Category deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategoryPosts,
  createCategory,
  updateCategory,
  deleteCategory,
};
