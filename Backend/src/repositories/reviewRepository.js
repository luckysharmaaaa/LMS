/**
 * Review Repository
 * Data access layer for course reviews
 * @module repositories/reviewRepository
 */

const CourseReview = require('../models/CourseReview');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Find reviews by course
 * @param {string} courseId - Course ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Reviews and pagination
 */
const findCourseReviews = async (courseId, options = {}) => {
  const {
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    isApproved = true
  } = options;

  const skip = (page - 1) * limit;
  const query = { course: courseId, deletedAt: null };

  if (isApproved !== undefined) {
    query.isApproved = isApproved;
  }

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const reviews = await CourseReview.find(query)
    .populate('user', 'firstName lastName profileImage')
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  const total = await CourseReview.countDocuments(query);

  return {
    reviews,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Find user review for course
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Review object
 */
const findUserReview = async (userId, courseId) => {
  return CourseReview.findOne({
    user: userId,
    course: courseId,
    deletedAt: null
  });
};

/**
 * Create review
 * @param {object} reviewData - Review data
 * @returns {Promise<object>} Created review
 */
const createReview = async (reviewData) => {
  const review = new CourseReview(reviewData);
  await review.save();
  return review.populate('user', 'firstName lastName profileImage');
};

/**
 * Update review
 * @param {string} reviewId - Review ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated review
 */
const updateReview = async (reviewId, updateData) => {
  return CourseReview.findByIdAndUpdate(
    reviewId,
    updateData,
    { new: true, runValidators: true }
  ).populate('user', 'firstName lastName profileImage');
};

/**
 * Delete review
 * @param {string} reviewId - Review ID
 * @returns {Promise<object>} Deleted review
 */
const deleteReview = async (reviewId) => {
  return CourseReview.findByIdAndUpdate(
    reviewId,
    { deletedAt: new Date() },
    { new: true }
  );
};

module.exports = {
  findCourseReviews,
  findUserReview,
  createReview,
  updateReview,
  deleteReview
};