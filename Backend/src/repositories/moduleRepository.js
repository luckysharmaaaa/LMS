/**
 * Module Repository
 * Data access layer for modules
 * @module repositories/moduleRepository
 */

const Module = require('../models/Module');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find module by ID
 * @param {string} moduleId - Module ID
 * @returns {Promise<object>} Module object
 */
const findModuleById = async (moduleId) => {
  const module = await Module.findOne({
    _id: moduleId,
    deletedAt: null
  }).populate('lessons');

  if (!module) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return module;
};

/**
 * Find modules by course
 * @param {string} courseId - Course ID
 * @returns {Promise<Array>} Modules array
 */
const findModulesByCourse = async (courseId) => {
  return Module.find({
    course: courseId,
    deletedAt: null
  })
    .populate('lessons')
    .sort({ displayOrder: 1 });
};

/**
 * Create module
 * @param {object} moduleData - Module data
 * @returns {Promise<object>} Created module
 */
const createModule = async (moduleData) => {
  const module = new Module(moduleData);
  await module.save();
  return module.populate('lessons');
};

/**
 * Update module
 * @param {string} moduleId - Module ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated module
 */
const updateModule = async (moduleId, updateData) => {
  const module = await findModuleById(moduleId);
  Object.assign(module, updateData);
  await module.save();
  return module.populate('lessons');
};

/**
 * Delete module (soft delete)
 * @param {string} moduleId - Module ID
 * @returns {Promise<object>} Deleted module
 */
const deleteModule = async (moduleId) => {
  const module = await findModuleById(moduleId);
  module.deletedAt = new Date();
  await module.save();
  return module;
};

module.exports = {
  findModuleById,
  findModulesByCourse,
  createModule,
  updateModule,
  deleteModule
};