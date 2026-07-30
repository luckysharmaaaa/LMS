/**
 * Quiz Repository
 * Data access layer for quizzes
 * @module repositories/quizRepository
 */

const Quiz = require('../models/Quiz');
const QuizSubmission = require('../models/QuizSubmission');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find quiz by ID
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Quiz object
 */
const findQuizById = async (quizId) => {
  const quiz = await Quiz.findOne({
    _id: quizId,
    deletedAt: null
  });

  if (!quiz) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return quiz;
};

/**
 * Find quizzes by lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<Array>} Quizzes array
 */
const findQuizzesByLesson = async (lessonId) => {
  return Quiz.find({
    lesson: lessonId,
    deletedAt: null
  });
};

/**
 * Create quiz
 * @param {object} quizData - Quiz data
 * @returns {Promise<object>} Created quiz
 */
const createQuiz = async (quizData) => {
  const quiz = new Quiz(quizData);
  await quiz.save();
  return quiz;
};

/**
 * Update quiz
 * @param {string} quizId - Quiz ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated quiz
 */
const updateQuiz = async (quizId, updateData) => {
  const quiz = await findQuizById(quizId);
  Object.assign(quiz, updateData);
  await quiz.save();
  return quiz;
};

/**
 * Delete quiz (soft delete)
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Deleted quiz
 */
const deleteQuiz = async (quizId) => {
  const quiz = await findQuizById(quizId);
  quiz.deletedAt = new Date();
  await quiz.save();
  return quiz;
};

/**
 * Add question to quiz
 * @param {string} quizId - Quiz ID
 * @param {object} questionData - Question data
 * @returns {Promise<object>} Updated quiz
 */
const addQuestion = async (quizId, questionData) => {
  const quiz = await findQuizById(quizId);
  const questionId = require('mongoose').Types.ObjectId();
  
  quiz.questions.push({
    _id: questionId,
    ...questionData
  });

  await quiz.save();
  return quiz;
};

/**
 * Get user quiz submission
 * @param {string} userId - User ID
 * @param {string} quizId - Quiz ID
 * @param {number} attemptNumber - Attempt number
 * @returns {Promise<object>} Quiz submission
 */
const getUserSubmission = async (userId, quizId, attemptNumber = 1) => {
  return QuizSubmission.findOne({
    user: userId,
    quiz: quizId,
    attemptNumber
  });
};

/**
 * Get user submission count
 * @param {string} userId - User ID
 * @param {string} quizId - Quiz ID
 * @returns {Promise<number>} Submission count
 */
const getUserSubmissionCount = async (userId, quizId) => {
  return QuizSubmission.countDocuments({
    user: userId,
    quiz: quizId
  });
};

/**
 * Create quiz submission
 * @param {object} submissionData - Submission data
 * @returns {Promise<object>} Created submission
 */
const createSubmission = async (submissionData) => {
  const submission = new QuizSubmission(submissionData);
  await submission.save();
  return submission;
};

/**
 * Update submission
 * @param {string} submissionId - Submission ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated submission
 */
const updateSubmission = async (submissionId, updateData) => {
  return QuizSubmission.findByIdAndUpdate(
    submissionId,
    updateData,
    { new: true, runValidators: true }
  );
};

module.exports = {
  findQuizById,
  findQuizzesByLesson,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  getUserSubmission,
  getUserSubmissionCount,
  createSubmission,
  updateSubmission
};