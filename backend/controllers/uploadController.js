const path = require('path');
const fs = require('fs');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @route   POST /api/admin/upload
 * @desc    Upload an image (supports Cloudinary or local file system storage)
 * @access  Private/Admin
 */
const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return errorResponse(res, 'No image file uploaded', 400);
    }

    // If Cloudinary credentials are provided, upload to Cloudinary
    if (isCloudinaryConfigured) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'blog-cms',
          resource_type: 'image',
        });

        // Clean up local temp file after Cloudinary upload
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }

        return successResponse(
          res,
          {
            url: result.secure_url,
            publicId: result.public_id,
            originalName: req.file.originalname,
            format: result.format,
            size: result.bytes,
          },
          'Image uploaded to Cloudinary successfully'
        );
      } catch (cloudinaryError) {
        console.error('[Cloudinary] Upload failed, falling back to local:', cloudinaryError.message);
      }
    }

    // Default: Local disk storage
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;

    return successResponse(
      res,
      {
        url: fileUrl,
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
      },
      'Image uploaded to local storage successfully'
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadImage,
};
