/**
 * Category Service
 * API calls for category endpoints
 * @module services/categoryService
 */

import api from './api';

/**
 * Get all categories
 * @param {object} params - Query parameters
 * @returns {Promise<object>} Categories and pagination
 */
export const getAllCategories = (params) => {
  return api.get('/categories', { params });
};

/**
 * Get active categories
 * @returns {Promise<Array>} Active categories
 */
export const getActiveCategories = () => {
  return api.get('/categories/active');
};

/**
 * Get category by ID
 * @param {string} categoryId - Category ID
 * @returns {Promise<object>} Category details
 */
export const getCategoryById = (categoryId) => {
  return api.get(`/categories/${categoryId}`);
};

/**
 * Create category (Admin only)
 * @param {object} data - Category data
 * @returns {Promise<object>} Created category
 */
export const createCategory = (data) => {
  return api.post('/categories', data);
};

/**
 * Update category (Admin only)
 * @param {string} categoryId - Category ID
 * @param {object} data - Update data
 * @returns {Promise<object>} Updated category
 */
export const updateCategory = (categoryId, data) => {
  return api.put(`/categories/${categoryId}`, data);
};

/**
 * Delete category (Admin only)
 * @param {string} categoryId - Category ID
 * @returns {Promise<object>} Success message
 */
export const deleteCategory = (categoryId) => {
  return api.delete(`/categories/${categoryId}`);
};

export default {
  getAllCategories,
  getActiveCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};