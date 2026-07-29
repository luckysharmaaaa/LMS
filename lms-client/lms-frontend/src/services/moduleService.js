/**
 * Module Service
 * API calls for module endpoints
 * @module services/moduleService
 */

import api from './api';

/**
 * Get modules by course
 * @param {string} courseId - Course ID
 * @returns {Promise<Array>} Modules
 */
export const getModulesByCourse = (courseId) => {
  return api.get(`/modules/course/${courseId}`);
};

/**
 * Get module by ID
 * @param {string} moduleId - Module ID
 * @returns {Promise<object>} Module details
 */
export const getModuleById = (moduleId) => {
  return api.get(`/modules/${moduleId}`);
};

/**
 * Create module
 * @param {object} data - Module data
 * @returns {Promise<object>} Created module
 */
export const createModule = (data) => {
  return api.post('/modules', data);
};

/**
 * Update module
 * @param {string} moduleId - Module ID
 * @param {object} data - Update data
 * @returns {Promise<object>} Updated module
 */
export const updateModule = (moduleId, data) => {
  return api.put(`/modules/${moduleId}`, data);
};

/**
 * Delete module
 * @param {string} moduleId - Module ID
 * @returns {Promise<object>} Success message
 */
export const deleteModule = (moduleId) => {
  return api.delete(`/modules/${moduleId}`);
};

export default {
  getModulesByCourse,
  getModuleById,
  createModule,
  updateModule,
  deleteModule
};