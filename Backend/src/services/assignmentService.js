/**
 * Assignment Service
 * Business logic for assignment operations
 * @module services/assignmentService
 */

const assignmentRepository = require('../repositories/assignmentRepository');
const logger = require('../config/logger');

/**
 * Get assignment by ID
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Assignment
 */
const getAssignmentById = async (assignmentId) => {
  try {
    return await assignmentRepository.findAssignmentById(assignmentId);
  } catch (error) {
    logger.error('Error getting assignment:', error);
    throw error;
  }
};

/**
 * Get assignments by lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<Array>} Assignments
 */
const getAssignmentsByLesson = async (lessonId) => {
  try {
    return await assignmentRepository.findAssignmentsByLesson(lessonId);
  } catch (error) {
    logger.error('Error getting assignments:', error);
    throw error;
  }
};

/**
 * Create assignment
 * @param {object} assignmentData - Assignment data
 * @returns {Promise<object>} Created assignment
 */
const createAssignment = async (assignmentData) => {
  try {
    return await assignmentRepository.createAssignment(assignmentData);
  } catch (error) {
    logger.error('Error creating assignment:', error);
    throw error;
  }
};

/**
 * Update assignment
 * @param {string} assignmentId - Assignment ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated assignment
 */
const updateAssignment = async (assignmentId, updateData) => {
  try {
    return await assignmentRepository.updateAssignment(assignmentId, updateData);
  } catch (error) {
    logger.error('Error updating assignment:', error);
    throw error;
  }
};

/**
 * Delete assignment
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Deleted assignment
 */
const deleteAssignment = async (assignmentId) => {
  try {
    return await assignmentRepository.deleteAssignment(assignmentId);
  } catch (error) {
    logger.error('Error deleting assignment:', error);
    throw error;
  }
};

/**
 * Get user submission
 * @param {string} userId - User ID
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Submission
 */
const getUserSubmission = async (userId, assignmentId) => {
  try {
    return await assignmentRepository.getUserSubmission(userId, assignmentId);
  } catch (error) {
    logger.error('Error getting submission:', error);
    throw error;
  }
};

/**
 * Submit assignment
 * @param {string} userId - User ID
 * @param {string} assignmentId - Assignment ID
 * @param {object} submissionData - Submission data
 * @returns {Promise<object>} Submission
 */
const submitAssignment = async (userId, assignmentId, submissionData) => {
  try {
    const assignment = await getAssignmentById(assignmentId);

    const submission = await assignmentRepository.upsertSubmission({
      user: userId,
      assignment: assignmentId,
      course: assignment.course,
      totalMarks: assignment.totalMarks,
      ...submissionData,
      status: 'submitted',
      submittedAt: new Date(),
      isLate: new Date() > assignment.dueDate
    });

    return submission;
  } catch (error) {
    logger.error('Error submitting assignment:', error);
    throw error;
  }
};

/**
 * Grade submission
 * @param {string} submissionId - Submission ID
 * @param {string} instructorId - Instructor ID
 * @param {object} gradeData - Grade data
 * @returns {Promise<object>} Graded submission
 */
const gradeSubmission = async (submissionId, instructorId, gradeData) => {
  try {
    return await assignmentRepository.gradeSubmission(
      submissionId,
      {
        ...gradeData,
        gradedBy: instructorId
      }
    );
  } catch (error) {
    logger.error('Error grading submission:', error);
    throw error;
  }
};

/**
 * Get pending submissions
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<Array>} Submissions
 */
const getPendingSubmissions = async (assignmentId) => {
  try {
    return await assignmentRepository.getPendingSubmissions(assignmentId);
  } catch (error) {
    logger.error('Error getting pending submissions:', error);
    throw error;
  }
};

module.exports = {
  getAssignmentById,
  getAssignmentsByLesson,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getUserSubmission,
  submitAssignment,
  gradeSubmission,
  getPendingSubmissions
};
