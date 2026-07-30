/**
 * Wishlist Controller
 * Handles wishlist endpoints
 * @module controllers/wishlistController
 */

const wishlistService = require('../services/wishlistService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get user wishlist
 * GET /api/wishlist
 */
const getWishlist = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const result = await wishlistService.getUserWishlist(req.user.userId, {
    page: parseInt(page),
    limit: parseInt(limit)
  });

  new SuccessResponse(
    result,
    'Wishlist retrieved successfully',
    200
  ).send(res);
});

/**
 * Add to wishlist
 * POST /api/wishlist
 */
const addToWishlist = asyncHandler(async (req, res) => {
  const { courseId } = req.validatedData;

  const wishlistItem = await wishlistService.addToWishlist(
    req.user.userId,
    courseId
  );

  logger.info(`Course ${courseId} added to wishlist`);

  new SuccessResponse(
    { wishlistItem },
    'Course added to wishlist',
    201
  ).send(res);
});

/**
 * Remove from wishlist
 * DELETE /api/wishlist/:courseId
 */
const removeFromWishlist = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  await wishlistService.removeFromWishlist(req.user.userId, courseId);

  logger.info(`Course ${courseId} removed from wishlist`);

  new SuccessResponse(
    null,
    'Course removed from wishlist',
    200
  ).send(res);
});

/**
 * Check if course in wishlist
 * GET /api/wishlist/check/:courseId
 */
const checkWishlist = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const inWishlist = await wishlistService.isInWishlist(
    req.user.userId,
    courseId
  );

  new SuccessResponse(
    { inWishlist },
    'Wishlist status retrieved',
    200
  ).send(res);
});

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  checkWishlist
};