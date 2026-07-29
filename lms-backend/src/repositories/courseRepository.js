/**
 * Course Repository
 * Data access layer for courses
 * @module repositories/courseRepository
 */

const Course = require('../models/Course');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find all courses
 * @param {object} options - Query options
 * @returns {Promise<object>} Courses and pagination
 */
const findAllCourses = async (options = {}) => {
  const {
    page = 1,
    limit = 10,
    search = '',
    category = null,
    level = null,
    status = 'published',
    instructor = null,
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = options;

  const skip = (page - 1) * limit;
  const query = { deletedAt: null };

  if (search) {
    query.$text = { $search: search };
  }

  if (category) {
    query.category = category;
  }

  if (level) {
    query.level = level;
  }

  if (status) {
    query.status = status;
  }

  if (instructor) {
    query.instructor = instructor;
  }

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const courses = await Course.find(query)
    .populate('instructor', 'firstName lastName profileImage')
    .populate('category', 'name slug')
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  const total = await Course.countDocuments(query);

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
 * Find course by ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Course object
 */
const findCourseById = async (courseId) => {
  const course = await Course.findOne({
    _id: courseId,
    deletedAt: null
  })
    .populate('instructor', 'firstName lastName profileImage bio')
    .populate('category', 'name slug')
    .populate({
      path: 'modules',
      populate: {
        path: 'lessons'
      }
    });

  if (!course) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return course;
};

/**
 * Find course by slug
 * @param {string} slug - Course slug
 * @returns {Promise<object>} Course object
 */
const findCourseBySlug = async (slug) => {
  const course = await Course.findOne({
    slug,
    isPublished: true,
    deletedAt: null
  })
    .populate('instructor', 'firstName lastName profileImage bio')
    .populate('category', 'name slug')
    .populate({
      path: 'modules',
      populate: {
        path: 'lessons'
      }
    });

  return course;
};

/**
 * Create course
 * @param {object} courseData - Course data
 * @returns {Promise<object>} Created course
 */
const createCourse = async (courseData) => {
  // Create slug from title
  const slug = courseData.title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

  // Check if slug already exists
  const existing = await Course.findOne({
    slug,
    instructor: courseData.instructor,
    deletedAt: null
  });

  if (existing) {
    throw new ErrorResponse(
      'Course with this title already exists',
      409
    );
  }

  const course = new Course({
    ...courseData,
    slug
  });

  await course.save();
  return course.populate('instructor category');
};

/**
 * Update course
 * @param {string} courseId - Course ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated course
 */
const updateCourse = async (courseId, updateData) => {
  const course = await findCourseById(courseId);

  Object.assign(course, updateData);
  await course.save();

  return course.populate('instructor category');
};

/**
 * Delete course (soft delete)
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Deleted course
 */
const deleteCourse = async (courseId) => {
  const course = await findCourseById(courseId);

  course.deletedAt = new Date();
  await course.save();

  return course;
};

/**
 * Get instructor courses
 * @param {string} instructorId - Instructor ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Courses and pagination
 */
const getInstructorCourses = async (instructorId, options = {}) => {
  return findAllCourses({
    ...options,
    instructor: instructorId
  });
};

/**
 * Update course status
 * @param {string} courseId - Course ID
 * @param {string} status - New status
 * @returns {Promise<object>} Updated course
 */
const updateCourseStatus = async (courseId, status) => {
  const course = await findCourseById(courseId);

  course.status = status;

  if (status === 'published') {
    course.isPublished = true;
    course.publishDate = new Date();
  } else if (status === 'draft') {
    course.isPublished = false;
  }

  await course.save();
  return course.populate('instructor category');
};

module.exports = {
  findAllCourses,
  findCourseById,
  findCourseBySlug,
  createCourse,
  updateCourse,
  deleteCourse,
  getInstructorCourses,
  updateCourseStatus
};