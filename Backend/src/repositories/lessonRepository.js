/**
 * Lesson Repository
 * Data access layer for lessons
 * @module repositories/lessonRepository
 */

const Lesson = require('../models/Lesson');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find lesson by ID
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<object>} Lesson object
 */
const findLessonById = async (lessonId) => {
  const lesson = await Lesson.findOne({
    _id: lessonId,
    deletedAt: null
  });

  if (!lesson) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return lesson;
};

/**
 * Find lessons by module
 * @param {string} moduleId - Module ID
 * @returns {Promise<Array>} Lessons array
 */
const findLessonsByModule = async (moduleId) => {
  return Lesson.find({
    module: moduleId,
    deletedAt: null
  }).sort({ displayOrder: 1 });
};

/**
 * Find lessons by course
 * @param {string} courseId - Course ID
 * @returns {Promise<Array>} Lessons array
 */
const findLessonsByCourse = async (courseId) => {
  return Lesson.find({
    course: courseId,
    deletedAt: null
  }).sort({ displayOrder: 1 });
};

/**
 * Create lesson
 * @param {object} lessonData - Lesson data
 * @returns {Promise<object>} Created lesson
 */
const createLesson = async (lessonData) => {
  const lesson = new Lesson(lessonData);
  await lesson.save();
  return lesson;
};

/**
 * Update lesson
 * @param {string} lessonId - Lesson ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated lesson
 */
const updateLesson = async (lessonId, updateData) => {
  const lesson = await findLessonById(lessonId);
  Object.assign(lesson, updateData);
  await lesson.save();
  return lesson;
};

/**
 * Delete lesson (soft delete)
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<object>} Deleted lesson
 */
const deleteLesson = async (lessonId) => {
  const lesson = await findLessonById(lessonId);
  lesson.deletedAt = new Date();
  await lesson.save();
  return lesson;
};

module.exports = {
  findLessonById,
  findLessonsByModule,
  findLessonsByCourse,
  createLesson,
  updateLesson,
  deleteLesson
};