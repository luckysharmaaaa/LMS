/**
 * Module Service
 * Business logic for module operations
 * @module services/moduleService
 */

const moduleRepository = require('../repositories/moduleRepository');
const logger = require('../config/logger');

/**
 * Get module by ID
 * @param {string} moduleId - Module ID
 * @returns {Promise<object>} Module
 */
const getModuleById = async (moduleId) => {
  try {
    return await moduleRepository.findModuleById(moduleId);
  } catch (error) {
    logger.error('Error getting module:', error);
    throw error;
  }
};

/**
 * Get modules by course
 * @param {string} courseId - Course ID
 * @returns {Promise<Array>} Modules
 */
const getModulesByCourse = async (courseId) => {
  try {
    return await moduleRepository.findModulesByCourse(courseId);
  } catch (error) {
    logger.error('Error getting modules:', error);
    throw error;
  }
};

/**
 * Create module
 * @param {object} moduleData - Module data
 * @returns {Promise<object>} Created module
 */
const createModule = async (moduleData) => {
  try {
    return await moduleRepository.createModule(moduleData);
  } catch (error) {
    logger.error('Error creating module:', error);
    throw error;
  }
};

/**
 * Update module
 * @param {string} moduleId - Module ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated module
 */
const updateModule = async (moduleId, updateData) => {
  try {
    return await moduleRepository.updateModule(moduleId, updateData);
  } catch (error) {
    logger.error('Error updating module:', error);
    throw error;
  }
};

/**
 * Delete module
 * @param {string} moduleId - Module ID
 * @returns {Promise<object>} Deleted module
 */
const deleteModule = async (moduleId) => {
  try {
    return await moduleRepository.deleteModule(moduleId);
  } catch (error) {
    logger.error('Error deleting module:', error);
    throw error;
  }
};

module.exports = {
  getModuleById,
  getModulesByCourse,
  createModule,
  updateModule,
  deleteModule
};