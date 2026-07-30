/**
 * Search Service
 * Business logic for search operations
 * @module services/searchService
 */

const searchRepository = require('../repositories/searchRepository');
const logger = require('../config/logger');

/**
 * Search courses
 * @param {object} filters - Search filters
 * @returns {Promise<object>} Courses and pagination
 */
const searchCourses = async (filters) => {
  try {
    return await searchRepository.searchCourses(filters);
  } catch (error) {
    logger.error('Error searching courses:', error);
    throw error;
  }
};

/**
 * Search instructors
 * @param {object} filters - Search filters
 * @returns {Promise<object>} Instructors and pagination
 */
const searchInstructors = async (filters) => {
  try {
    return await searchRepository.searchInstructors(filters);
  } catch (error) {
    logger.error('Error searching instructors:', error);
    throw error;
  }
};

/**
 * Get search suggestions
 * @param {string} query - Search query
 * @returns {Promise<object>} Suggestions
 */
const getSearchSuggestions = async (query) => {
  try {
    if (!query || query.length < 2) {
      return { courses: [], instructors: [] };
    }

    const courses = await searchRepository.searchCourses({
      query,
      limit: 5
    });

    const instructors = await searchRepository.searchInstructors({
      query,
      limit: 5
    });

    return {
      courses: courses.courses,
      instructors: instructors.instructors
    };
  } catch (error) {
    logger.error('Error getting search suggestions:', error);
    return { courses: [], instructors: [] };
  }
};

module.exports = {
  searchCourses,
  searchInstructors,
  getSearchSuggestions
};