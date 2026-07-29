/**
 * Analytics Service
 * Business logic for analytics
 * @module services/analyticsService
 */

const analyticsRepository = require('../repositories/analyticsRepository');
const courseRepository = require('../repositories/courseRepository');
const logger = require('../config/logger');

/**
 * Get course analytics
 * @param {string} courseId - Course ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Analytics data
 */
const getCourseAnalytics = async (courseId, options) => {
  try {
    return await analyticsRepository.getCourseAnalytics(courseId, options);
  } catch (error) {
    logger.error('Error getting course analytics:', error);
    throw error;
  }
};

/**
 * Get instructor analytics
 * @param {string} instructorId - Instructor ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Analytics data
 */
const getInstructorAnalytics = async (instructorId, options) => {
  try {
    return await analyticsRepository.getInstructorAnalytics(instructorId, options);
  } catch (error) {
    logger.error('Error getting instructor analytics:', error);
    throw error;
  }
};

/**
 * Get platform analytics (Admin only)
 * @param {object} options - Query options
 * @returns {Promise<object>} Analytics data
 */
const getPlatformAnalytics = async (options) => {
  try {
    return await analyticsRepository.getPlatformAnalytics(options);
  } catch (error) {
    logger.error('Error getting platform analytics:', error);
    throw error;
  }
};

/**
 * Track course view
 * @param {string} courseId - Course ID
 * @returns {Promise<void>}
 */
const trackCourseView = async (courseId) => {
  try {
    const course = await courseRepository.findCourseById(courseId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await analyticsRepository.upsertAnalytics({
      analyticsType: 'course',
      course: courseId,
      period: 'daily',
      date: today,
      metrics: {
        viewCount: (course.viewCount || 0) + 1
      }
    });
  } catch (error) {
    logger.error('Error tracking course view:', error);
  }
};

module.exports = {
  getCourseAnalytics,
  getInstructorAnalytics,
  getPlatformAnalytics,
  trackCourseView
};