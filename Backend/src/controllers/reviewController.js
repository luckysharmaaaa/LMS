/**
 * Review Controller
 * Handles review endpoints
 * @module controllers/reviewController
 */

const reviewService = require('../services/reviewService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get course reviews
 * GET /api/reviews/course/:courseId
 */
const getCourseReviews = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } =
    req.query;

  const result = await reviewService.getCourseReviews(courseId, {
    page: parseInt(page),
    limit: parseInt(limit),
    sortBy,
    sortOrder
  });

  new SuccessResponse(result, 'Reviews retrieved successfully', 200).send(res);
});

/**
 * Create review
 * POST /api/reviews
 */
const createReview = asyncHandler(async (req, res) => {
  const reviewData = req.validatedData;

  const review = await reviewService.createReview(req.user.userId, reviewData);

  logger.info(`Review created: ${review._id}`);

  new SuccessResponse(review, 'Review created successfully', 201).send(res);
});

/**
 * Update review
 * PUT /api/reviews/:id
 */
const updateReview = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const review = await reviewService.updateReview(
    req.user.userId,
    id,
    updateData
  );

  logger.info(`Review updated: ${id}`);

  new SuccessResponse(review, 'Review updated successfully', 200).send(res);
});

/**
 * Delete review
 * DELETE /api/reviews/:id
 */
const deleteReview = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await reviewService.deleteReview(req.user.userId, id);

  logger.info(`Review deleted: ${id}`);

  new SuccessResponse(null, 'Review deleted successfully', 200).send(res);
});

module.exports = {
  getCourseReviews,
  createReview,
  updateReview,
  deleteReview
};