/**
 * Lesson Service
 * Business logic for lesson operations
 * @module services/lessonService
 */

const lessonRepository = require('../repositories/lessonRepository');
const logger = require('../config/logger');

/**
 * Get lesson by ID
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<object>} Lesson
 */
const getLessonById = async (lessonId) => {
  try {
    return await lessonRepository.findLessonById(lessonId);
  } catch (error) {
    logger.error('Error getting lesson:', error);
    throw error;
  }
};

/**
 * Get lessons by module
 * @param {string} moduleId - Module ID
 * @returns {Promise<Array>} Lessons
 */
const getLessonsByModule = async (moduleId) => {
  try {
    return await lessonRepository.findLessonsByModule(moduleId);
  } catch (error) {
    logger.error('Error getting lessons:', error);
    throw error;
  }
};

/**
 * Get lessons by course
 * @param {string} courseId - Course ID
 * @returns {Promise<Array>} Lessons
 */
const getLessonsByCourse = async (courseId) => {
  try {
    return await lessonRepository.findLessonsByCourse(courseId);
  } catch (error) {
    logger.error('Error getting lessons:', error);
    throw error;
  }
};

/**
 * Create lesson
 * @param {object} lessonData - Lesson data
 * @returns {Promise<object>} Created lesson
 */
const createLesson = async (lessonData) => {
  try {
    return await lessonRepository.createLesson(lessonData);
  } catch (error) {
    logger.error('Error creating lesson:', error);
    throw error;
  }
};

/**
 * Update lesson
 * @param {string} lessonId - Lesson ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated lesson
 */
const updateLesson = async (lessonId, updateData) => {
  try {
    return await lessonRepository.updateLesson(lessonId, updateData);
  } catch (error) {
    logger.error('Error updating lesson:', error);
    throw error;
  }
};

/**
 * Delete lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<object>} Deleted lesson
 */
const deleteLesson = async (lessonId) => {
  try {
    return await lessonRepository.deleteLesson(lessonId);
  } catch (error) {
    logger.error('Error deleting lesson:', error);
    throw error;
  }
};

module.exports = {
  getLessonById,
  getLessonsByModule,
  getLessonsByCourse,
  createLesson,
  updateLesson,
  deleteLesson
};