/**
 * Review Service
 * Business logic for course reviews
 * @module services/reviewService
 */

const reviewRepository = require('../repositories/reviewRepository');
const courseRepository = require('../repositories/courseRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Create review
 * @param {string} userId - User ID
 * @param {object} reviewData - Review data
 * @returns {Promise<object>} Created review
 */
const createReview = async (userId, reviewData) => {
  try {
    // Check if user already reviewed this course
    const existing = await reviewRepository.findUserReview(
      userId,
      reviewData.courseId
    );

    if (existing) {
      throw new ErrorResponse(
        'You have already reviewed this course',
        409
      );
    }

    const review = await reviewRepository.createReview({
      ...reviewData,
      user: userId,
      course: reviewData.courseId
    });

    // Update course rating
    await updateCourseRating(reviewData.courseId);

    logger.info(`Review created: ${review._id}`);

    return review;
  } catch (error) {
    logger.error('Error creating review:', error);
    throw error;
  }
};

/**
 * Update review
 * @param {string} userId - User ID
 * @param {string} reviewId - Review ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated review
 */
const updateReview = async (userId, reviewId, updateData) => {
  try {
    const Review = require('../models/CourseReview');
    const review = await Review.findById(reviewId);

    if (!review) {
      throw new ErrorResponse('Review not found', 404);
    }

    if (review.user.toString() !== userId) {
      throw new ErrorResponse(
        'You can only update your own reviews',
        403
      );
    }

    const updated = await reviewRepository.updateReview(reviewId, updateData);

    // Update course rating
    await updateCourseRating(review.course);

    return updated;
  } catch (error) {
    logger.error('Error updating review:', error);
    throw error;
  }
};

/**
 * Delete review
 * @param {string} userId - User ID
 * @param {string} reviewId - Review ID
 * @returns {Promise<object>} Deleted review
 */
const deleteReview = async (userId, reviewId) => {
  try {
    const Review = require('../models/CourseReview');
    const review = await Review.findById(reviewId);

    if (!review) {
      throw new ErrorResponse('Review not found', 404);
    }

    if (review.user.toString() !== userId) {
      throw new ErrorResponse(
        'You can only delete your own reviews',
        403
      );
    }

    const deleted = await reviewRepository.deleteReview(reviewId);

    // Update course rating
    await updateCourseRating(review.course);

    logger.info(`Review deleted: ${reviewId}`);

    return deleted;
  } catch (error) {
    logger.error('Error deleting review:', error);
    throw error;
  }
};

/**
 * Get course reviews
 * @param {string} courseId - Course ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Reviews and pagination
 */
const getCourseReviews = async (courseId, options) => {
  try {
    return await reviewRepository.findCourseReviews(courseId, options);
  } catch (error) {
    logger.error('Error getting reviews:', error);
    throw error;
  }
};

/**
 * Update course rating
 * @param {string} courseId - Course ID
 * @returns {Promise<void>}
 */
const updateCourseRating = async (courseId) => {
  try {
    const CourseReview = require('../models/CourseReview');
    const reviews = await CourseReview.find({
      course: courseId,
      deletedAt: null
    });

    if (reviews.length === 0) {
      await courseRepository.updateCourse(courseId, {
        averageRating: 0,
        ratingCount: 0
      });
      return;
    }

    const averageRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await courseRepository.updateCourse(courseId, {
      averageRating: Math.round(averageRating * 10) / 10,
      ratingCount: reviews.length
    });
  } catch (error) {
    logger.error('Error updating course rating:', error);
  }
};

module.exports = {
  createReview,
  updateReview,
  deleteReview,
  getCourseReviews,
  updateCourseRating
};