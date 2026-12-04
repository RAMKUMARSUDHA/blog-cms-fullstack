const Tag = require('../models/Tag');
const Post = require('../models/Post');
const { createSlug } = require('../utils/slugify');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @route   GET /api/tags
 * @desc    Get all tags with post count
 * @access  Public
 */
const getTags = async (req, res, next) => {
  try {
    const tags = await Tag.find().sort({ name: 1 }).lean();

    const tagsWithCount = await Promise.all(
      tags.map(async (t) => {
        const postCount = await Post.countDocuments({
          tags: t._id,
          status: 'published',
        });
        return {
          ...t,
          postCount,
        };
      })
    );

    return successResponse(res, tagsWithCount, 'Tags retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/tags
 * @desc    Create a tag
 * @access  Private/Admin
 */
const createTag = async (req, res, next) => {
  try {
    const { name, slug } = req.body;

    if (!name || !name.trim()) {
      return errorResponse(res, 'Tag name is required', 400);
    }

    const finalSlug = slug ? createSlug(slug) : createSlug(name);
    const existing = await Tag.findOne({
      $or: [{ slug: finalSlug }, { name: name.trim() }],
    });

    if (existing) {
      return errorResponse(res, 'Tag name or slug already exists', 400);
    }

    const tag = await Tag.create({
      name: name.trim(),
      slug: finalSlug,
    });

    return successResponse(res, tag, 'Tag created successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/tags/:id
 * @desc    Update a tag
 * @access  Private/Admin
 */
const updateTag = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug } = req.body;

    const tag = await Tag.findById(id);
    if (!tag) {
      return errorResponse(res, 'Tag not found', 404);
    }

    if (name) tag.name = name.trim();

    if (slug) {
      const newSlug = createSlug(slug);
      if (newSlug !== tag.slug) {
        const existing = await Tag.findOne({ slug: newSlug, _id: { $ne: id } });
        if (existing) {
          return errorResponse(res, 'Slug already taken', 400);
        }
        tag.slug = newSlug;
      }
    }

    await tag.save();
    return successResponse(res, tag, 'Tag updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/tags/:id
 * @desc    Delete a tag
 * @access  Private/Admin
 */
const deleteTag = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tag = await Tag.findByIdAndDelete(id);

    if (!tag) {
      return errorResponse(res, 'Tag not found', 404);
    }

    // Pull tag from any posts
    await Post.updateMany({ tags: id }, { $pull: { tags: id } });

    return successResponse(res, { id }, 'Tag deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTags,
  createTag,
  updateTag,
  deleteTag,
};
