/**
 * Search Controller
 * Handles search endpoints
 * @module controllers/searchController
 */

const searchService = require('../services/searchService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');

/**
 * Advanced course search
 * GET /api/search/courses
 */
const searchCourses = asyncHandler(async (req, res) => {
  const {
    query = '',
    category = null,
    level = null,
    minPrice = null,
    maxPrice = null,
    minRating = null,
    maxRating = null,
    minDuration = null,
    maxDuration = null,
    sortBy = 'relevance',
    page = 1,
    limit = 10
  } = req.query;

  const result = await searchService.searchCourses({
    query,
    category,
    level,
    minPrice: minPrice ? parseFloat(minPrice) : null,
    maxPrice: maxPrice ? parseFloat(maxPrice) : null,
    minRating: minRating ? parseFloat(minRating) : null,
    maxRating: maxRating ? parseFloat(maxRating) : null,
    minDuration: minDuration ? parseInt(minDuration) : null,
    maxDuration: maxDuration ? parseInt(maxDuration) : null,
    sortBy,
    page: parseInt(page),
    limit: parseInt(limit)
  });

  new SuccessResponse(result, 'Courses found successfully', 200).send(res);
});

/**
 * Search instructors
 * GET /api/search/instructors
 */
const searchInstructors = asyncHandler(async (req, res) => {
  const {
    query = '',
    page = 1,
    limit = 10
  } = req.query;

  const result = await searchService.searchInstructors({
    query,
    page: parseInt(page),
    limit: parseInt(limit)
  });

  new SuccessResponse(result, 'Instructors found successfully', 200).send(res);
});

/**
 * Get search suggestions
 * GET /api/search/suggestions
 */
const getSearchSuggestions = asyncHandler(async (req, res) => {
  const { query = '' } = req.query;

  const suggestions = await searchService.getSearchSuggestions(query);

  new SuccessResponse(
    suggestions,
    'Suggestions retrieved successfully',
    200
  ).send(res);
});

module.exports = {
  searchCourses,
  searchInstructors,
  getSearchSuggestions
};