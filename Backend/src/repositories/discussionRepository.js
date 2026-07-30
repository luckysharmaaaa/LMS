/**
 * Discussion Repository
 * Data access layer for discussions
 * @module repositories/discussionRepository
 */

const Discussion = require('../models/Discussion');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Find discussions by course
 * @param {string} courseId - Course ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Discussions and pagination
 */
const findCourseDiscussions = async (courseId, options = {}) => {
  const {
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    lessonId = null
  } = options;

  const skip = (page - 1) * limit;
  const query = {
    course: courseId,
    parentDiscussion: null,
    deletedAt: null,
    isApproved: true
  };

  if (lessonId) {
    query.lesson = lessonId;
  }

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const discussions = await Discussion.find(query)
    .populate('user', 'firstName lastName profileImage')
    .populate('replies')
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  const total = await Discussion.countDocuments(query);

  return {
    discussions,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Find discussion by ID
 * @param {string} discussionId - Discussion ID
 * @returns {Promise<object>} Discussion object
 */
const findDiscussionById = async (discussionId) => {
  const discussion = await Discussion.findOne({
    _id: discussionId,
    deletedAt: null
  })
    .populate('user', 'firstName lastName profileImage')
    .populate({
      path: 'replies',
      populate: {
        path: 'user',
        select: 'firstName lastName profileImage'
      }
    });

  if (!discussion) {
    throw new ErrorResponse(
      'Discussion not found',
      404
    );
  }

  return discussion;
};

/**
 * Create discussion
 * @param {object} discussionData - Discussion data
 * @returns {Promise<object>} Created discussion
 */
const createDiscussion = async (discussionData) => {
  const discussion = new Discussion(discussionData);
  await discussion.save();
  return discussion.populate('user', 'firstName lastName profileImage');
};

/**
 * Add reply to discussion
 * @param {string} discussionId - Discussion ID
 * @param {string} replyId - Reply ID
 * @returns {Promise<object>} Updated discussion
 */
const addReply = async (discussionId, replyId) => {
  return Discussion.findByIdAndUpdate(
    discussionId,
    { $push: { replies: replyId } },
    { new: true }
  ).populate('user replies');
};

/**
 * Like discussion
 * @param {string} discussionId - Discussion ID
 * @param {string} userId - User ID
 * @returns {Promise<object>} Updated discussion
 */
const likeDiscussion = async (discussionId, userId) => {
  return Discussion.findByIdAndUpdate(
    discussionId,
    {
      $addToSet: { likedBy: userId },
      $inc: { likes: 1 }
    },
    { new: true }
  );
};

/**
 * Unlike discussion
 * @param {string} discussionId - Discussion ID
 * @param {string} userId - User ID
 * @returns {Promise<object>} Updated discussion
 */
const unlikeDiscussion = async (discussionId, userId) => {
  return Discussion.findByIdAndUpdate(
    discussionId,
    {
      $pull: { likedBy: userId },
      $inc: { likes: -1 }
    },
    { new: true }
  );
};

/**
 * Delete discussion
 * @param {string} discussionId - Discussion ID
 * @returns {Promise<object>} Deleted discussion
 */
const deleteDiscussion = async (discussionId) => {
  return Discussion.findByIdAndUpdate(
    discussionId,
    { deletedAt: new Date() },
    { new: true }
  );
};

module.exports = {
  findCourseDiscussions,
  findDiscussionById,
  createDiscussion,
  addReply,
  likeDiscussion,
  unlikeDiscussion,
  deleteDiscussion
};