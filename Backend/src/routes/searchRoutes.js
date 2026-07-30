/**
 * Search Routes
 * Defines all search endpoints
 * @module routes/searchRoutes
 */

const express = require('express');
const searchController = require('../controllers/searchController');

const router = express.Router();

// Public routes
router.get('/courses', searchController.searchCourses);
router.get('/instructors', searchController.searchInstructors);
router.get('/suggestions', searchController.getSearchSuggestions);

module.exports = router;