/**
 * Lesson Service
 * API calls for lesson endpoints
 * @module services/lessonService
 */

import api from './api';

/**
 * Get lessons by module
 * @param {string} moduleId - Module ID
 * @returns {Promise<Array>} Lessons
 */
export const getLessonsByModule = (moduleId) => {
  return api.get(`/lessons/module/${moduleId}`);
};

/**
 * Get lesson by ID
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<object>} Lesson details
 */
export const getLessonById = (lessonId) => {
  return api.get(`/lessons/${lessonId}`);
};

/**
 * Create lesson
 * @param {object} data - Lesson data
 * @returns {Promise<object>} Created lesson
 */
export const createLesson = (data) => {
  return api.post('/lessons', data);
};

/**
 * Update lesson
 * @param {string} lessonId - Lesson ID
 * @param {object} data - Update data
 * @returns {Promise<object>} Updated lesson
 */
export const updateLesson = (lessonId, data) => {
  return api.put(`/lessons/${lessonId}`, data);
};

/**
 * Delete lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<object>} Success message
 */
export const deleteLesson = (lessonId) => {
  return api.delete(`/lessons/${lessonId}`);
};

export default {
  getLessonsByModule,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson
};