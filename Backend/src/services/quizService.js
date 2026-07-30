/**
 * Quiz Service
 * Business logic for quiz operations
 * @module services/quizService
 */

const quizRepository = require('../repositories/quizRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Get quiz by ID
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Quiz
 */
const getQuizById = async (quizId) => {
  try {
    return await quizRepository.findQuizById(quizId);
  } catch (error) {
    logger.error('Error getting quiz:', error);
    throw error;
  }
};

/**
 * Get quizzes by lesson
 * @param {string} lessonId - Lesson ID
 * @returns {Promise<Array>} Quizzes
 */
const getQuizzesByLesson = async (lessonId) => {
  try {
    return await quizRepository.findQuizzesByLesson(lessonId);
  } catch (error) {
    logger.error('Error getting quizzes:', error);
    throw error;
  }
};

/**
 * Create quiz
 * @param {object} quizData - Quiz data
 * @returns {Promise<object>} Created quiz
 */
const createQuiz = async (quizData) => {
  try {
    return await quizRepository.createQuiz(quizData);
  } catch (error) {
    logger.error('Error creating quiz:', error);
    throw error;
  }
};

/**
 * Update quiz
 * @param {string} quizId - Quiz ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated quiz
 */
const updateQuiz = async (quizId, updateData) => {
  try {
    return await quizRepository.updateQuiz(quizId, updateData);
  } catch (error) {
    logger.error('Error updating quiz:', error);
    throw error;
  }
};

/**
 * Delete quiz
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Deleted quiz
 */
const deleteQuiz = async (quizId) => {
  try {
    return await quizRepository.deleteQuiz(quizId);
  } catch (error) {
    logger.error('Error deleting quiz:', error);
    throw error;
  }
};

/**
 * Add question to quiz
 * @param {string} quizId - Quiz ID
 * @param {object} questionData - Question data
 * @returns {Promise<object>} Updated quiz
 */
const addQuestion = async (quizId, questionData) => {
  try {
    return await quizRepository.addQuestion(quizId, questionData);
  } catch (error) {
    logger.error('Error adding question:', error);
    throw error;
  }
};

/**
 * Start quiz attempt
 * @param {string} userId - User ID
 * @param {string} quizId - Quiz ID
 * @returns {Promise<object>} Quiz submission
 */
const startQuizAttempt = async (userId, quizId) => {
  try {
    const quiz = await getQuizById(quizId);

    // Check if user can take quiz
    const submissionCount = await quizRepository.getUserSubmissionCount(
      userId,
      quizId
    );

    if (quiz.maxAttempts && submissionCount >= quiz.maxAttempts) {
      throw new ErrorResponse(
        'Maximum attempts reached for this quiz',
        403
      );
    }

    // Create new submission
    const submission = await quizRepository.createSubmission({
      user: userId,
      quiz: quizId,
      course: quiz.course,
      attemptNumber: submissionCount + 1,
      totalMarks: quiz.totalMarks,
      startedAt: new Date()
    });

    return submission;
  } catch (error) {
    logger.error('Error starting quiz attempt:', error);
    throw error;
  }
};

/**
 * Submit quiz
 * @param {string} submissionId - Submission ID
 * @param {object} answers - Quiz answers
 * @returns {Promise<object>} Evaluated submission
 */
const submitQuiz = async (submissionId, answers) => {
  try {
    const submission = await quizRepository.updateSubmission(
      submissionId,
      {
        answers,
        status: 'submitted',
        submittedAt: new Date()
      }
    );

    // Auto-evaluate for MCQ questions
    const earnedMarks = evaluateQuiz(submission);

    return quizRepository.updateSubmission(submissionId, {
      earnedMarks,
      status: 'evaluated',
      evaluatedAt: new Date(),
      isPassed: earnedMarks >= submission.quiz.passingScore
    });
  } catch (error) {
    logger.error('Error submitting quiz:', error);
    throw error;
  }
};

/**
 * Evaluate quiz answers
 * @param {object} submission - Quiz submission
 * @returns {number} Earned marks
 */
const evaluateQuiz = (submission) => {
  let earnedMarks = 0;

  submission.answers.forEach((answer) => {
    const question = submission.quiz.questions.find(
      (q) => q._id.toString() === answer.questionId.toString()
    );

    if (!question) return;

    if (question.questionType === 'mcq') {
      const correctOption = question.options.find((o) => o.isCorrect);
      if (answer.selectedOptions[0] === correctOption._id.toString()) {
        earnedMarks += question.marks;
      }
    } else if (question.questionType === 'multiple_correct') {
      const correctOptions = question.options
        .filter((o) => o.isCorrect)
        .map((o) => o._id.toString());

      const userOptions = answer.selectedOptions || [];

      if (
        correctOptions.length === userOptions.length &&
        correctOptions.every((o) => userOptions.includes(o))
      ) {
        earnedMarks += question.marks;
      }
    }
  });

  return earnedMarks;
};

module.exports = {
  getQuizById,
  getQuizzesByLesson,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  startQuizAttempt,
  submitQuiz,
  evaluateQuiz
};