/**
 * Discussion Service
 * Business logic for discussions
 * @module services/discussionService
 */

const discussionRepository = require('../repositories/discussionRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Create discussion
 * @param {string} userId - User ID
 * @param {object} discussionData - Discussion data
 * @returns {Promise<object>} Created discussion
 */
const createDiscussion = async (userId, discussionData) => {
  try {
    const discussion = await discussionRepository.createDiscussion({
      ...discussionData,
      user: userId,
      course: discussionData.courseId,
      lesson: discussionData.lessonId || null
    });

    logger.info(`Discussion created: ${discussion._id}`);

    return discussion;
  } catch (error) {
    logger.error('Error creating discussion:', error);
    throw error;
  }
};

/**
 * Reply to discussion
 * @param {string} userId - User ID
 * @param {string} discussionId - Discussion ID
 * @param {object} replyData - Reply data
 * @returns {Promise<object>} Created reply
 */
const replyToDiscussion = async (userId, discussionId, replyData) => {
  try {
    const parentDiscussion = await discussionRepository.findDiscussionById(
      discussionId
    );

    const reply = await discussionRepository.createDiscussion({
      title: `Re: ${parentDiscussion.title}`,
      message: replyData.message,
      user: userId,
      course: parentDiscussion.course,
      lesson: parentDiscussion.lesson,
      parentDiscussion: discussionId,
      discussionType: 'comment'
    });

    // Add reply to parent
    await discussionRepository.addReply(discussionId, reply._id);

    logger.info(`Reply created: ${reply._id}`);

    return reply;
  } catch (error) {
    logger.error('Error replying to discussion:', error);
    throw error;
  }
};

/**
 * Get course discussions
 * @param {string} courseId - Course ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Discussions and pagination
 */
const getCourseDiscussions = async (courseId, options) => {
  try {
    return await discussionRepository.findCourseDiscussions(courseId, options);
  } catch (error) {
    logger.error('Error getting discussions:', error);
    throw error;
  }
};

/**
 * Like discussion
 * @param {string} userId - User ID
 * @param {string} discussionId - Discussion ID
 * @returns {Promise<object>} Updated discussion
 */
const likeDiscussion = async (userId, discussionId) => {
  try {
    return await discussionRepository.likeDiscussion(discussionId, userId);
  } catch (error) {
    logger.error('Error liking discussion:', error);
    throw error;
  }
};

/**
 * Unlike discussion
 * @param {string} userId - User ID
 * @param {string} discussionId - Discussion ID
 * @returns {Promise<object>} Updated discussion
 */
const unlikeDiscussion = async (userId, discussionId) => {
  try {
    return await discussionRepository.unlikeDiscussion(discussionId, userId);
  } catch (error) {
    logger.error('Error unliking discussion:', error);
    throw error;
  }
};

/**
 * Delete discussion
 * @param {string} userId - User ID
 * @param {string} discussionId - Discussion ID
 * @returns {Promise<object>} Deleted discussion
 */
const deleteDiscussion = async (userId, discussionId) => {
  try {
    const Discussion = require('../models/Discussion');
    const discussion = await Discussion.findById(discussionId);

    if (!discussion) {
      throw new ErrorResponse('Discussion not found', 404);
    }

    if (discussion.user.toString() !== userId) {
      throw new ErrorResponse(
        'You can only delete your own discussions',
        403
      );
    }

    const deleted = await discussionRepository.deleteDiscussion(discussionId);

    logger.info(`Discussion deleted: ${discussionId}`);

    return deleted;
  } catch (error) {
    logger.error('Error deleting discussion:', error);
    throw error;
  }
};

module.exports = {
  createDiscussion,
  replyToDiscussion,
  getCourseDiscussions,
  likeDiscussion,
  unlikeDiscussion,
  deleteDiscussion
};