/**
 * Lesson Controller
 * Handles lesson endpoints
 * @module controllers/lessonController
 */

const lessonService = require('../services/lessonService');
const moduleService = require('../services/moduleService');
const courseService = require('../services/courseService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const ErrorResponse = require('../utils/errorResponse');
const logger = require('../config/logger');

/**
 * Get lessons by module
 * GET /api/lessons/module/:moduleId
 */
const getLessonsByModule = asyncHandler(async (req, res) => {
  const { moduleId } = req.params;

  const lessons = await lessonService.getLessonsByModule(moduleId);

  new SuccessResponse(lessons, 'Lessons retrieved successfully', 200).send(res);
});

/**
 * Get lesson by ID
 * GET /api/lessons/:id
 */
const getLessonById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const lesson = await lessonService.getLessonById(id);

  new SuccessResponse(lesson, 'Lesson retrieved successfully', 200).send(res);
});

/**
 * Create lesson
 * POST /api/lessons
 */
const createLesson = asyncHandler(async (req, res) => {
  const { moduleId, courseId, ...lessonData } = req.validatedData;

  // Verify permissions
  const course = await courseService.getCourseById(courseId);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to create lessons for this course',
      403
    );
  }

  const lesson = await lessonService.createLesson({
    ...lessonData,
    module: moduleId,
    course: courseId
  });

  logger.info(`Lesson created: ${lesson._id}`);

  new SuccessResponse(lesson, 'Lesson created successfully', 201).send(res);
});

/**
 * Update lesson
 * PUT /api/lessons/:id
 */
const updateLesson = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const lesson = await lessonService.getLessonById(id);
  const course = await courseService.getCourseById(lesson.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to update this lesson',
      403
    );
  }

  const updatedLesson = await lessonService.updateLesson(id, updateData);

  logger.info(`Lesson updated: ${id}`);

  new SuccessResponse(updatedLesson, 'Lesson updated successfully', 200).send(res);
});

/**
 * Delete lesson
 * DELETE /api/lessons/:id
 */
const deleteLesson = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const lesson = await lessonService.getLessonById(id);
  const course = await courseService.getCourseById(lesson.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to delete this lesson',
      403
    );
  }

  await lessonService.deleteLesson(id);

  logger.info(`Lesson deleted: ${id}`);

  new SuccessResponse(null, 'Lesson deleted successfully', 200).send(res);
});

module.exports = {
  getLessonsByModule,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson
};