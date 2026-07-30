/**
 * Analytics Repository
 * Data access layer for analytics
 * @module repositories/analyticsRepository
 */

const Analytics = require('../models/Analytics');

/**
 * Get course analytics
 * @param {string} courseId - Course ID
 * @param {object} options - Query options
 * @returns {Promise<Array>} Analytics data
 */
const getCourseAnalytics = async (courseId, options = {}) => {
  const {
    startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate = new Date(),
    period = 'daily'
  } = options;

  return Analytics.find({
    course: courseId,
    analyticsType: 'course',
    period,
    date: { $gte: startDate, $lte: endDate }
  }).sort({ date: 1 });
};

/**
 * Get instructor analytics
 * @param {string} instructorId - Instructor ID
 * @param {object} options - Query options
 * @returns {Promise<Array>} Analytics data
 */
const getInstructorAnalytics = async (instructorId, options = {}) => {
  const {
    startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate = new Date(),
    period = 'daily'
  } = options;

  return Analytics.find({
    instructor: instructorId,
    analyticsType: 'instructor',
    period,
    date: { $gte: startDate, $lte: endDate }
  }).sort({ date: 1 });
};

/**
 * Get platform analytics
 * @param {object} options - Query options
 * @returns {Promise<Array>} Analytics data
 */
const getPlatformAnalytics = async (options = {}) => {
  const {
    startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate = new Date(),
    period = 'daily'
  } = options;

  return Analytics.find({
    analyticsType: 'platform',
    period,
    date: { $gte: startDate, $lte: endDate }
  }).sort({ date: 1 });
};

/**
 * Create or update analytics
 * @param {object} data - Analytics data
 * @returns {Promise<object>} Analytics record
 */
const upsertAnalytics = async (data) => {
  const {
    analyticsType,
    course,
    user,
    instructor,
    period,
    date,
    metrics
  } = data;

  const query = {
    analyticsType,
    course: course || null,
    user: user || null,
    instructor: instructor || null,
    period,
    date: new Date(date).setHours(0, 0, 0, 0)
  };

  return Analytics.findOneAndUpdate(
    query,
    { metrics, updatedAt: Date.now() },
    { upsert: true, new: true }
  );
};

module.exports = {
  getCourseAnalytics,
  getInstructorAnalytics,
  getPlatformAnalytics,
  upsertAnalytics
};