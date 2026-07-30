/**
 * Discussion Controller
 * Handles discussion endpoints
 * @module controllers/discussionController
 */

const discussionService = require('../services/discussionService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get course discussions
 * GET /api/discussions/course/:courseId
 */
const getCourseDiscussions = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { page = 1, limit = 10, lessonId = null } = req.query;

  const result = await discussionService.getCourseDiscussions(courseId, {
    page: parseInt(page),
    limit: parseInt(limit),
    lessonId
  });

  new SuccessResponse(
    result,
    'Discussions retrieved successfully',
    200
  ).send(res);
});

/**
 * Create discussion
 * POST /api/discussions
 */
const createDiscussion = asyncHandler(async (req, res) => {
  const discussionData = req.validatedData;

  const discussion = await discussionService.createDiscussion(
    req.user.userId,
    discussionData
  );

  logger.info(`Discussion created: ${discussion._id}`);

  new SuccessResponse(discussion, 'Discussion created successfully', 201).send(
    res
  );
});

/**
 * Reply to discussion
 * POST /api/discussions/:id/reply
 */
const replyToDiscussion = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const replyData = req.validatedData;

  const reply = await discussionService.replyToDiscussion(
    req.user.userId,
    id,
    replyData
  );

  logger.info(`Reply created to discussion: ${id}`);

  new SuccessResponse(reply, 'Reply created successfully', 201).send(res);
});

/**
 * Like discussion
 * POST /api/discussions/:id/like
 */
const likeDiscussion = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const discussion = await discussionService.likeDiscussion(
    req.user.userId,
    id
  );

  new SuccessResponse(discussion, 'Discussion liked', 200).send(res);
});

/**
 * Unlike discussion
 * POST /api/discussions/:id/unlike
 */
const unlikeDiscussion = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const discussion = await discussionService.unlikeDiscussion(
    req.user.userId,
    id
  );

  new SuccessResponse(discussion, 'Discussion unliked', 200).send(res);
});

/**
 * Delete discussion
 * DELETE /api/discussions/:id
 */
const deleteDiscussion = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await discussionService.deleteDiscussion(req.user.userId, id);

  logger.info(`Discussion deleted: ${id}`);

  new SuccessResponse(null, 'Discussion deleted successfully', 200).send(res);
});

module.exports = {
  getCourseDiscussions,
  createDiscussion,
  replyToDiscussion,
  likeDiscussion,
  unlikeDiscussion,
  deleteDiscussion
};