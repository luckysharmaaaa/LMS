/**
 * Assignment Repository
 * Data access layer for assignments
 * @module repositories/assignmentRepository
 */

const Assignment = require('../models/Assignment');
const AssignmentSubmission = require('../models/AssignmentSubmission');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find assignment by ID
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Assignment object
 */
const findAssignmentById = async (assignmentId) => {
  const assignment = await Assignment.findOne({
    _id: assignmentId,
    deletedAt: null
  });

  if (!assignment) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return assignment;
};

/**
 * Find assignments by lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<Array>} Assignments array
 */
const findAssignmentsByLesson = async (lessonId) => {
  return Assignment.find({
    lesson: lessonId,
    deletedAt: null
  });
};

/**
 * Create assignment
 * @param {object} assignmentData - Assignment data
 * @returns {Promise<object>} Created assignment
 */
const createAssignment = async (assignmentData) => {
  const assignment = new Assignment(assignmentData);
  await assignment.save();
  return assignment;
};

/**
 * Update assignment
 * @param {string} assignmentId - Assignment ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated assignment
 */
const updateAssignment = async (assignmentId, updateData) => {
  const assignment = await findAssignmentById(assignmentId);
  Object.assign(assignment, updateData);
  await assignment.save();
  return assignment;
};

/**
 * Delete assignment (soft delete)
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Deleted assignment
 */
const deleteAssignment = async (assignmentId) => {
  const assignment = await findAssignmentById(assignmentId);
  assignment.deletedAt = new Date();
  await assignment.save();
  return assignment;
};

/**
 * Get user submission
 * @param {string} userId - User ID
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Submission object
 */
const getUserSubmission = async (userId, assignmentId) => {
  return AssignmentSubmission.findOne({
    user: userId,
    assignment: assignmentId
  });
};

/**
 * Create or update submission
 * @param {object} submissionData - Submission data
 * @returns {Promise<object>} Created/Updated submission
 */
const upsertSubmission = async (submissionData) => {
  const { user, assignment } = submissionData;

  let submission = await AssignmentSubmission.findOne({
    user,
    assignment
  });

  if (submission) {
    Object.assign(submission, submissionData);
  } else {
    submission = new AssignmentSubmission(submissionData);
  }

  await submission.save();
  return submission;
};

/**
 * Get pending submissions for assignment
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<Array>} Submissions array
 */
const getPendingSubmissions = async (assignmentId) => {
  return AssignmentSubmission.find({
    assignment: assignmentId,
    status: { $ne: 'graded' }
  })
    .populate('user', 'firstName lastName email');
};

/**
 * Grade submission
 * @param {string} submissionId - Submission ID
 * @param {object} gradeData - Grade data
 * @returns {Promise<object>} Updated submission
 */
const gradeSubmission = async (submissionId, gradeData) => {
  return AssignmentSubmission.findByIdAndUpdate(
    submissionId,
    {
      ...gradeData,
      status: 'graded',
      gradedAt: new Date()
    },
    { new: true, runValidators: true }
  ).populate('user', 'firstName lastName email');
};

module.exports = {
  findAssignmentById,
  findAssignmentsByLesson,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getUserSubmission,
  upsertSubmission,
  getPendingSubmissions,
  gradeSubmission
};