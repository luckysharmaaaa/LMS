/**
 * Analytics Controller
 * Handles analytics endpoints
 * @module controllers/analyticsController
 */

const analyticsService = require('../services/analyticsService');
const courseService = require('../services/courseService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Get course analytics
 * GET /api/analytics/course/:courseId
 */
const getCourseAnalytics = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { startDate, endDate, period = 'daily' } = req.query;

  // Verify course ownership
  const course = await courseService.getCourseById(courseId);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to view these analytics',
      403
    );
  }

  const analytics = await analyticsService.getCourseAnalytics(courseId, {
    startDate: startDate ? new Date(startDate) : undefined,
    endDate: endDate ? new Date(endDate) : undefined,
    period
  });

  new SuccessResponse(
    { analytics, course },
    'Course analytics retrieved successfully',
    200
  ).send(res);
});

/**
 * Get instructor analytics
 * GET /api/analytics/instructor
 */
const getInstructorAnalytics = asyncHandler(async (req, res) => {
  const { startDate, endDate, period = 'daily' } = req.query;

  const analytics = await analyticsService.getInstructorAnalytics(
    req.user.userId,
    {
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      period
    }
  );

  new SuccessResponse(
    { analytics },
    'Instructor analytics retrieved successfully',
    200
  ).send(res);
});

/**
 * Get platform analytics (Admin only)
 * GET /api/analytics/platform
 */
const getPlatformAnalytics = asyncHandler(async (req, res) => {
  const { startDate, endDate, period = 'daily' } = req.query;

  const analytics = await analyticsService.getPlatformAnalytics({
    startDate: startDate ? new Date(startDate) : undefined,
    endDate: endDate ? new Date(endDate) : undefined,
    period
  });

  new SuccessResponse(
    { analytics },
    'Platform analytics retrieved successfully',
    200
  ).send(res);
});

module.exports = {
  getCourseAnalytics,
  getInstructorAnalytics,
  getPlatformAnalytics
};