/**
 * Quiz Service
 * API calls for quiz endpoints
 * @module services/quizService
 */

import api from './api';

/**
 * Get quiz by ID
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Quiz details
 */
export const getQuizById = (quizId) => {
  return api.get(`/quizzes/${quizId}`);
};

/**
 * Get quizzes by lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<Array>} Quizzes
 */
export const getQuizzesByLesson = (lessonId) => {
  return api.get(`/quizzes/lesson/${lessonId}`);
};

/**
 * Create quiz
 * @param {object} data - Quiz data
 * @returns {Promise<object>} Created quiz
 */
export const createQuiz = (data) => {
  return api.post('/quizzes', data);
};

/**
 * Update quiz
 * @param {string} quizId - Quiz ID
 * @param {object} data - Update data
 * @returns {Promise<object>} Updated quiz
 */
export const updateQuiz = (quizId, data) => {
  return api.put(`/quizzes/${quizId}`, data);
};

/**
 * Delete quiz
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Success message
 */
export const deleteQuiz = (quizId) => {
  return api.delete(`/quizzes/${quizId}`);
};

/**
 * Add question to quiz
 * @param {string} quizId - Quiz ID
 * @param {object} data - Question data
 * @returns {Promise<object>} Updated quiz
 */
export const addQuestion = (quizId, data) => {
  return api.post(`/quizzes/${quizId}/questions`, data);
};

/**
 * Start quiz attempt
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Quiz submission
 */
export const startAttempt = (quizId) => {
  return api.post(`/quizzes/${quizId}/start`);
};

/**
 * Submit quiz
 * @param {string} submissionId - Submission ID
 * @param {object} data - Submission data
 * @returns {Promise<object>} Submission result
 */
export const submitQuiz = (submissionId, data) => {
  return api.post(`/quizzes/submissions/${submissionId}/submit`, data);
};

export default {
  getQuizById,
  getQuizzesByLesson,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  startAttempt,
  submitQuiz
};