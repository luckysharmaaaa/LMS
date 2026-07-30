/**
 * Category Service
 * Business logic for category operations
 * @module services/categoryService
 */

const categoryRepository = require('../repositories/categoryRepository');
const logger = require('../config/logger');

/**
 * Get all categories
 * @param {object} options - Query options
 * @returns {Promise<object>} Categories and pagination
 */
const getAllCategories = async (options) => {
  try {
    return await categoryRepository.findAllCategories(options);
  } catch (error) {
    logger.error('Error getting categories:', error);
    throw error;
  }
};

/**
 * Get category by ID
 * @param {string} categoryId - Category ID
 * @returns {Promise<object>} Category
 */
const getCategoryById = async (categoryId) => {
  try {
    return await categoryRepository.findCategoryById(categoryId);
  } catch (error) {
    logger.error('Error getting category:', error);
    throw error;
  }
};

/**
 * Get active categories
 * @returns {Promise<Array>} Active categories
 */
const getActiveCategories = async () => {
  try {
    return await categoryRepository.getActiveCategories();
  } catch (error) {
    logger.error('Error getting active categories:', error);
    throw error;
  }
};

/**
 * Create category
 * @param {object} categoryData - Category data
 * @returns {Promise<object>} Created category
 */
const createCategory = async (categoryData) => {
  try {
    return await categoryRepository.createCategory(categoryData);
  } catch (error) {
    logger.error('Error creating category:', error);
    throw error;
  }
};

/**
 * Update category
 * @param {string} categoryId - Category ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated category
 */
const updateCategory = async (categoryId, updateData) => {
  try {
    return await categoryRepository.updateCategory(categoryId, updateData);
  } catch (error) {
    logger.error('Error updating category:', error);
    throw error;
  }
};

/**
 * Delete category
 * @param {string} categoryId - Category ID
 * @returns {Promise<object>} Deleted category
 */
const deleteCategory = async (categoryId) => {
  try {
    return await categoryRepository.deleteCategory(categoryId);
  } catch (error) {
    logger.error('Error deleting category:', error);
    throw error;
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  getActiveCategories,
  createCategory,
  updateCategory,
  deleteCategory
};