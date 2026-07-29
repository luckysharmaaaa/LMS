/**
 * Category Repository
 * Data access layer for categories
 * @module repositories/categoryRepository
 */

const Category = require('../models/Category');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find all categories
 * @param {object} options - Query options
 * @returns {Promise<Array>} Categories array
 */
const findAllCategories = async (options = {}) => {
  const {
    page = 1,
    limit = 10,
    search = '',
    isActive = true,
    sortBy = 'displayOrder',
    sortOrder = 'asc'
  } = options;

  const skip = (page - 1) * limit;
  const query = { deletedAt: null };

  if (isActive !== undefined) {
    query.isActive = isActive;
  }

  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const categories = await Category.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit)
    .populate('parentCategory', 'name slug');

  const total = await Category.countDocuments(query);

  return {
    categories,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Find category by ID
 * @param {string} categoryId - Category ID
 * @returns {Promise<object>} Category object
 */
const findCategoryById = async (categoryId) => {
  const category = await Category.findOne({
    _id: categoryId,
    deletedAt: null
  }).populate('parentCategory', 'name slug');

  if (!category) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return category;
};

/**
 * Find category by slug
 * @param {string} slug - Category slug
 * @returns {Promise<object>} Category object
 */
const findCategoryBySlug = async (slug) => {
  const category = await Category.findOne({
    slug,
    deletedAt: null
  }).populate('parentCategory', 'name slug');

  return category;
};

/**
 * Create category
 * @param {object} categoryData - Category data
 * @returns {Promise<object>} Created category
 */
const createCategory = async (categoryData) => {
  // Check if category name already exists
  const existing = await Category.findOne({
    name: categoryData.name,
    deletedAt: null
  });

  if (existing) {
    throw new ErrorResponse(
      'Category with this name already exists',
      409
    );
  }

  // Create slug from name
  const slug = categoryData.name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

  const category = new Category({
    ...categoryData,
    slug
  });

  await category.save();
  return category.populate('parentCategory', 'name slug');
};

/**
 * Update category
 * @param {string} categoryId - Category ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated category
 */
const updateCategory = async (categoryId, updateData) => {
  const category = await findCategoryById(categoryId);

  // Check if name is being changed and if it already exists
  if (updateData.name && updateData.name !== category.name) {
    const existing = await Category.findOne({
      name: updateData.name,
      _id: { $ne: categoryId },
      deletedAt: null
    });

    if (existing) {
      throw new ErrorResponse(
        'Category with this name already exists',
        409
      );
    }
  }

  Object.assign(category, updateData);
  await category.save();

  return category.populate('parentCategory', 'name slug');
};

/**
 * Delete category (soft delete)
 * @param {string} categoryId - Category ID
 * @returns {Promise<object>} Deleted category
 */
const deleteCategory = async (categoryId) => {
  const category = await findCategoryById(categoryId);

  category.deletedAt = new Date();
  await category.save();

  return category;
};

/**
 * Get active categories for frontend
 * @returns {Promise<Array>} Active categories
 */
const getActiveCategories = async () => {
  return Category.find({
    isActive: true,
    deletedAt: null
  })
    .select('name slug icon color description')
    .sort({ displayOrder: 1 })
    .populate('parentCategory', 'name slug');
};

module.exports = {
  findAllCategories,
  findCategoryById,
  findCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  getActiveCategories
};