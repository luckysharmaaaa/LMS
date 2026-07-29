/**
 * Search Repository
 * Data access layer for search operations
 * @module repositories/searchRepository
 */

const Course = require('../models/Course');
const User = require('../models/User');
const { ROLES } = require('../constants/roleConstants');

/**
 * Advanced course search
 * @param {object} filters - Search filters
 * @returns {Promise<object>} Courses and pagination
 */
const searchCourses = async (filters = {}) => {
  const {
    query = '',
    category = null,
    level = null,
    minPrice = null,
    maxPrice = null,
    minRating = null,
    maxRating = null,
    minDuration = null,
    maxDuration = null,
    sortBy = 'relevance',
    page = 1,
    limit = 10
  } = filters;

  const skip = (page - 1) * limit;
  const courseFilter = { isPublished: true, deletedAt: null };

  // Text search
  if (query) {
    courseFilter.$text = { $search: query };
  }

  // Category filter
  if (category) {
    courseFilter.category = category;
  }

  // Level filter
  if (level) {
    courseFilter.level = level;
  }

  // Price range filter
  if (minPrice !== null || maxPrice !== null) {
    courseFilter.price = {};
    if (minPrice !== null) courseFilter.price.$gte = minPrice;
    if (maxPrice !== null) courseFilter.price.$lte = maxPrice;
  }

  // Rating filter
  if (minRating !== null || maxRating !== null) {
    courseFilter.averageRating = {};
    if (minRating !== null) courseFilter.averageRating.$gte = minRating;
    if (maxRating !== null) courseFilter.averageRating.$lte = maxRating;
  }

  // Duration filter
  if (minDuration !== null || maxDuration !== null) {
    courseFilter['duration.value'] = {};
    if (minDuration !== null) courseFilter['duration.value'].$gte = minDuration;
    if (maxDuration !== null) courseFilter['duration.value'].$lte = maxDuration;
  }

  // Sorting
  const sortOptions = {};
  switch (sortBy) {
    case 'rating':
      sortOptions.averageRating = -1;
      break;
    case 'price':
      sortOptions.price = 1;
      break;
    case 'students':
      sortOptions.enrollmentCount = -1;
      break;
    case 'newest':
      sortOptions.createdAt = -1;
      break;
    default:
      sortOptions.score = { $meta: 'textScore' };
  }

  const courses = await Course.find(courseFilter)
    .populate('instructor', 'firstName lastName profileImage')
    .populate('category', 'name')
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  const total = await Course.countDocuments(courseFilter);

  return {
    courses,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Search instructors
 * @param {object} filters - Search filters
 * @returns {Promise<object>} Instructors and pagination
 */
const searchInstructors = async (filters = {}) => {
  const {
    query = '',
    page = 1,
    limit = 10
  } = filters;

  const skip = (page - 1) * limit;
  const instructorFilter = {
    role: ROLES.INSTRUCTOR,
    deletedAt: null,
    isActive: true
  };

  if (query) {
    instructorFilter.$or = [
      { firstName: { $regex: query, $options: 'i' } },
      { lastName: { $regex: query, $options: 'i' } },
      { bio: { $regex: query, $options: 'i' } }
    ];
  }

  const instructors = await User.find(instructorFilter)
    .select('firstName lastName profileImage bio totalCoursesTaught')
    .sort({ totalCoursesTaught: -1 })
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments(instructorFilter);

  return {
    instructors,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

module.exports = {
  searchCourses,
  searchInstructors
};