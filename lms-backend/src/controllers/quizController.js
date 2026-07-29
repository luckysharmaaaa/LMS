/**
 * Quiz Controller
 * Handles quiz endpoints
 * @module controllers/quizController
 */

const quizService = require('../services/quizService');
const courseService = require('../services/courseService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const ErrorResponse = require('../utils/errorResponse');
const logger = require('../config/logger');

/**
 * Get quiz by ID
 * GET /api/quizzes/:id
 */
const getQuizById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const quiz = await quizService.getQuizById(id);

  new SuccessResponse(quiz, 'Quiz retrieved successfully', 200).send(res);
});

/**
 * Get quizzes by lesson
 * GET /api/quizzes/lesson/:lessonId
 */
const getQuizzesByLesson = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;

  const quizzes = await quizService.getQuizzesByLesson(lessonId);

  new SuccessResponse(quizzes, 'Quizzes retrieved successfully', 200).send(res);
});

/**
 * Create quiz
 * POST /api/quizzes
 */
const createQuiz = asyncHandler(async (req, res) => {
  const { courseId, ...quizData } = req.validatedData;

  const course = await courseService.getCourseById(courseId);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to create quizzes for this course',
      403
    );
  }

  const quiz = await quizService.createQuiz({
    ...quizData,
    course: courseId
  });

  logger.info(`Quiz created: ${quiz._id}`);

  new SuccessResponse(quiz, 'Quiz created successfully', 201).send(res);
});

/**
 * Update quiz
 * PUT /api/quizzes/:id
 */
const updateQuiz = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const quiz = await quizService.getQuizById(id);
  const course = await courseService.getCourseById(quiz.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to update this quiz',
      403
    );
  }

  const updatedQuiz = await quizService.updateQuiz(id, updateData);

  logger.info(`Quiz updated: ${id}`);

  new SuccessResponse(updatedQuiz, 'Quiz updated successfully', 200).send(res);
});

/**
 * Delete quiz
 * DELETE /api/quizzes/:id
 */
const deleteQuiz = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const quiz = await quizService.getQuizById(id);
  const course = await courseService.getCourseById(quiz.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to delete this quiz',
      403
    );
  }

  await quizService.deleteQuiz(id);

  logger.info(`Quiz deleted: ${id}`);

  new SuccessResponse(null, 'Quiz deleted successfully', 200).send(res);
});

/**
 * Add question to quiz
 * POST /api/quizzes/:id/questions
 */
const addQuestion = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const questionData = req.validatedData;

  const quiz = await quizService.getQuizById(id);
  const course = await courseService.getCourseById(quiz.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to modify this quiz',
      403
    );
  }

  const updatedQuiz = await quizService.addQuestion(id, {
    ...questionData,
    displayOrder: quiz.questions.length
  });

  logger.info(`Question added to quiz: ${id}`);

  new SuccessResponse(updatedQuiz, 'Question added successfully', 201).send(res);
});

/**
 * Start quiz attempt
 * POST /api/quizzes/:id/start
 */
const startAttempt = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const submission = await quizService.startQuizAttempt(req.user.userId, id);

  new SuccessResponse(submission, 'Quiz attempt started successfully', 201).send(res);
});

/**
 * Submit quiz
 * POST /api/quizzes/submissions/:submissionId/submit
 */
const submitQuiz = asyncHandler(async (req, res) => {
  const { submissionId } = req.params;
  const { answers } = req.validatedData;

  const submission = await quizService.submitQuiz(submissionId, answers);

  logger.info(`Quiz submitted: ${submissionId}`);

  new SuccessResponse(submission, 'Quiz submitted successfully', 200).send(res);
});

module.exports = {
  getQuizById,
  getQuizzesByLesson,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  startAttempt,
  submitQuiz
};