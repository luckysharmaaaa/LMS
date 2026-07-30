/**
 * Analytics Routes
 * Defines all analytics endpoints
 * @module routes/analyticsRoutes
 */

const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Protected routes
router.get(
  '/course/:courseId',
  authenticate,
  analyticsController.getCourseAnalytics
);

router.get(
  '/instructor',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  analyticsController.getInstructorAnalytics
);

router.get(
  '/platform',
  authenticate,
  authorize(ROLES.ADMIN),
  analyticsController.getPlatformAnalytics
);

module.exports = router;