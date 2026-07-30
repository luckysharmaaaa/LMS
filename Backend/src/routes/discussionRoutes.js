/**
 * Discussion Routes
 * Defines all discussion endpoints
 * @module routes/discussionRoutes
 */

const express = require('express');
const discussionController = require('../controllers/discussionController');
const { authenticate } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createDiscussionSchema,
  replyDiscussionSchema
} = require('../validators/discussionValidator');

const router = express.Router();

// Public routes
router.get('/course/:courseId', discussionController.getCourseDiscussions);

// Protected routes
router.post(
  '/',
  authenticate,
  validate(createDiscussionSchema),
  discussionController.createDiscussion
);

router.post(
  '/:id/reply',
  authenticate,
  validate(replyDiscussionSchema),
  discussionController.replyToDiscussion
);

router.post('/:id/like', authenticate, discussionController.likeDiscussion);

router.post('/:id/unlike', authenticate, discussionController.unlikeDiscussion);

router.delete('/:id', authenticate, discussionController.deleteDiscussion);

module.exports = router;