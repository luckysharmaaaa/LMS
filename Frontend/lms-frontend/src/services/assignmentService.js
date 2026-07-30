/**
 * Assignment Service
 * API calls for assignment endpoints
 * @module services/assignmentService
 */

import api from './api';

/**
 * Get assignment by ID
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Assignment details
 */
export const getAssignmentById = (assignmentId) => {
  return api.get(`/assignments/${assignmentId}`);
};

/**
 * Get assignments by lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<Array>} Assignments
 */
export const getAssignmentsByLesson = (lessonId) => {
  return api.get(`/assignments/lesson/${lessonId}`);
};

/**
 * Create assignment
 * @param {object} data - Assignment data
 * @returns {Promise<object>} Created assignment
 */
export const createAssignment = (data) => {
  return api.post('/assignments', data);
};

/**
 * Update assignment
 * @param {string} assignmentId - Assignment ID
 * @param {object} data - Update data
 * @returns {Promise<object>} Updated assignment
 */
export const updateAssignment = (assignmentId, data) => {
  return api.put(`/assignments/${assignmentId}`, data);
};

/**
 * Delete assignment
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} Success message
 */
export const deleteAssignment = (assignmentId) => {
  return api.delete(`/assignments/${assignmentId}`);
};

/**
 * Get user submission
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<object>} User submission
 */
export const getUserSubmission = (assignmentId) => {
  return api.get(`/assignments/${assignmentId}/submission`);
};

/**
 * Submit assignment
 * @param {string} assignmentId - Assignment ID
 * @param {object} data - Submission data
 * @returns {Promise<object>} Submitted assignment
 */
export const submitAssignment = (assignmentId, data) => {
  return api.post(`/assignments/${assignmentId}/submit`, data);
};

/**
 * Get pending submissions
 * @param {string} assignmentId - Assignment ID
 * @returns {Promise<Array>} Pending submissions
 */
export const getPendingSubmissions = (assignmentId) => {
  return api.get(`/assignments/${assignmentId}/submissions/pending`);
};

/**
 * Grade submission
 * @param {string} submissionId - Submission ID
 * @param {object} data - Grade data
 * @returns {Promise<object>} Graded submission
 */
export const gradeSubmission = (submissionId, data) => {
  return api.post(`/assignments/submissions/${submissionId}/grade`, data);
};

export default {
  getAssignmentById,
  getAssignmentsByLesson,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getUserSubmission,
  submitAssignment,
  getPendingSubmissions,
  gradeSubmission
};