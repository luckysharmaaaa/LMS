/**
 * Review Routes
 * Defines all review endpoints
 * @module routes/reviewRoutes
 */

const express = require('express');
const reviewController = require('../controllers/reviewController');
const { authenticate } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createReviewSchema,
  updateReviewSchema
} = require('../validators/reviewValidator');

const router = express.Router();

// Public routes
router.get('/course/:courseId', reviewController.getCourseReviews);

// Protected routes
router.post(
  '/',
  authenticate,
  validate(createReviewSchema),
  reviewController.createReview
);

router.put(
  '/:id',
  authenticate,
  validate(updateReviewSchema),
  reviewController.updateReview
);

router.delete('/:id', authenticate, reviewController.deleteReview);

module.exports = router;