/**
 * Course Controller
 * Handles course endpoints
 * @module controllers/courseController
 */

const courseService = require('../services/courseService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get all courses
 * GET /api/courses
 */
const getAllCourses = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = '',
    category = null,
    level = null,
    status = 'published',
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = req.query;

  const result = await courseService.getAllCourses({
    page: parseInt(page),
    limit: parseInt(limit),
    search,
    category,
    level,
    status,
    sortBy,
    sortOrder
  });

  new SuccessResponse(result, 'Courses retrieved successfully', 200).send(res);
});

/**
 * Get course by ID
 * GET /api/courses/:id
 */
const getCourseById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const course = await courseService.getCourseById(id);

  new SuccessResponse(course, 'Course retrieved successfully', 200).send(res);
});

/**
 * Get instructor courses
 * GET /api/courses/instructor/:instructorId
 */
const getInstructorCourses = asyncHandler(async (req, res) => {
  const { instructorId } = req.params;
  const {
    page = 1,
    limit = 10,
    search = '',
    status = null,
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = req.query;

  const result = await courseService.getInstructorCourses(
    instructorId,
    {
      page: parseInt(page),
      limit: parseInt(limit),
      search,
      status,
      sortBy,
      sortOrder
    }
  );

  new SuccessResponse(result, 'Instructor courses retrieved successfully', 200).send(res);
});

/**
 * Create course (Instructor/Admin only)
 * POST /api/courses
 */
const createCourse = asyncHandler(async (req, res) => {
  const courseData = {
    ...req.validatedData,
    instructor: req.user.userId
  };

  const course = await courseService.createCourse(courseData);

  logger.info(`Course created: ${course._id} by ${req.user.userId}`);

  new SuccessResponse(course, 'Course created successfully', 201).send(res);
});

/**
 * Update course (Instructor/Admin only)
 * PUT /api/courses/:id
 */
const updateCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const course = await courseService.updateCourse(
    id,
    req.user.userId,
    updateData
  );

  logger.info(`Course updated: ${id}`);

  new SuccessResponse(course, 'Course updated successfully', 200).send(res);
});

/**
 * Delete course (Instructor/Admin only)
 * DELETE /api/courses/:id
 */
const deleteCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await courseService.deleteCourse(id, req.user.userId);

  logger.info(`Course deleted: ${id}`);

  new SuccessResponse(null, 'Course deleted successfully', 200).send(res);
});

/**
 * Publish course (Instructor/Admin only)
 * POST /api/courses/:id/publish
 */
const publishCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const course = await courseService.publishCourse(id, req.user.userId);

  logger.info(`Course published: ${id}`);

  new SuccessResponse(course, 'Course published successfully', 200).send(res);
});

/**
 * Unpublish course (Instructor/Admin only)
 * POST /api/courses/:id/unpublish
 */
const unpublishCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const course = await courseService.unpublishCourse(id, req.user.userId);

  logger.info(`Course unpublished: ${id}`);

  new SuccessResponse(course, 'Course unpublished successfully', 200).send(res);
});

module.exports = {
  getAllCourses,
  getCourseById,
  getInstructorCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  publishCourse,
  unpublishCourse
};