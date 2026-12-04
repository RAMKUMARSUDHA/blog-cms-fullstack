const Author = require('../models/Author');
const Post = require('../models/Post');
const { createSlug } = require('../utils/slugify');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @route   GET /api/authors
 * @desc    Get all authors with published post count
 * @access  Public
 */
const getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().sort({ name: 1 }).lean();

    const authorsWithCount = await Promise.all(
      authors.map(async (auth) => {
        const postCount = await Post.countDocuments({
          author: auth._id,
          status: 'published',
        });
        return {
          ...auth,
          postCount,
        };
      })
    );

    return successResponse(res, authorsWithCount, 'Authors retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/authors/:slug
 * @desc    Get author by slug and their published posts
 * @access  Public
 */
const getAuthorBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const author = await Author.findOne({ slug });

    if (!author) {
      return errorResponse(res, 'Author not found', 404);
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 9));
    const skip = (page - 1) * limit;

    const filter = {
      author: author._id,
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
        author,
        posts,
      },
      'Author profile and posts retrieved',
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
 * @route   POST /api/admin/authors
 * @desc    Create an author
 * @access  Private/Admin
 */
const createAuthor = async (req, res, next) => {
  try {
    const { name, slug, bio, profileImage, socialLinks } = req.body;

    if (!name || !name.trim()) {
      return errorResponse(res, 'Author name is required', 400);
    }

    const finalSlug = slug ? createSlug(slug) : createSlug(name);
    const existing = await Author.findOne({ slug: finalSlug });

    if (existing) {
      return errorResponse(res, 'Author slug already exists', 400);
    }

    const author = await Author.create({
      name: name.trim(),
      slug: finalSlug,
      bio: bio || '',
      profileImage: profileImage || '',
      socialLinks: socialLinks || {},
    });

    return successResponse(res, author, 'Author created successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/authors/:id
 * @desc    Update an author
 * @access  Private/Admin
 */
const updateAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug, bio, profileImage, socialLinks } = req.body;

    const author = await Author.findById(id);
    if (!author) {
      return errorResponse(res, 'Author not found', 404);
    }

    if (name) author.name = name.trim();
    if (bio !== undefined) author.bio = bio;
    if (profileImage !== undefined) author.profileImage = profileImage;
    if (socialLinks !== undefined) author.socialLinks = socialLinks;

    if (slug) {
      const newSlug = createSlug(slug);
      if (newSlug !== author.slug) {
        const existing = await Author.findOne({ slug: newSlug, _id: { $ne: id } });
        if (existing) {
          return errorResponse(res, 'Slug already taken', 400);
        }
        author.slug = newSlug;
      }
    }

    await author.save();
    return successResponse(res, author, 'Author updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/authors/:id
 * @desc    Delete an author
 * @access  Private/Admin
 */
const deleteAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const author = await Author.findById(id);

    if (!author) {
      return errorResponse(res, 'Author not found', 404);
    }

    const postsCount = await Post.countDocuments({ author: id });
    if (postsCount > 0) {
      return errorResponse(
        res,
        `Cannot delete author. There are ${postsCount} post(s) authored by this person. Please reassign them first.`,
        400
      );
    }

    await Author.findByIdAndDelete(id);
    return successResponse(res, { id }, 'Author deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAuthors,
  getAuthorBySlug,
  createAuthor,
  updateAuthor,
  deleteAuthor,
};
