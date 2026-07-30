/**
 * Category Controller
 * Handles category endpoints
 * @module controllers/categoryController
 */

const categoryService = require('../services/categoryService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get all categories
 * GET /api/categories
 */
const getAllCategories = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search = '', isActive = true } = req.query;

  const result = await categoryService.getAllCategories({
    page: parseInt(page),
    limit: parseInt(limit),
    search,
    isActive: isActive === 'true'
  });

  new SuccessResponse(result, 'Categories retrieved successfully', 200).send(res);
});

/**
 * Get active categories
 * GET /api/categories/active
 */
const getActiveCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.getActiveCategories();

  new SuccessResponse(categories, 'Active categories retrieved successfully', 200).send(res);
});

/**
 * Get category by ID
 * GET /api/categories/:id
 */
const getCategoryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const category = await categoryService.getCategoryById(id);

  new SuccessResponse(category, 'Category retrieved successfully', 200).send(res);
});

/**
 * Create category (Admin only)
 * POST /api/categories
 */
const createCategory = asyncHandler(async (req, res) => {
  const categoryData = req.validatedData;

  const category = await categoryService.createCategory(categoryData);

  logger.info(`Category created: ${category._id}`);

  new SuccessResponse(category, 'Category created successfully', 201).send(res);
});

/**
 * Update category (Admin only)
 * PUT /api/categories/:id
 */
const updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const category = await categoryService.updateCategory(id, updateData);

  logger.info(`Category updated: ${id}`);

  new SuccessResponse(category, 'Category updated successfully', 200).send(res);
});

/**
 * Delete category (Admin only)
 * DELETE /api/categories/:id
 */
const deleteCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const category = await categoryService.deleteCategory(id);

  logger.info(`Category deleted: ${id}`);

  new SuccessResponse(null, 'Category deleted successfully', 200).send(res);
});

module.exports = {
  getAllCategories,
  getActiveCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};