/**
 * Quiz Routes
 * Defines all quiz endpoints
 * @module routes/quizRoutes
 */

const express = require('express');
const quizController = require('../controllers/quizController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createQuizSchema,
  updateQuizSchema,
  addQuestionSchema,
  submitQuizSchema
} = require('../validators/quizValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Public routes
router.get('/:id', quizController.getQuizById);
router.get('/lesson/:lessonId', quizController.getQuizzesByLesson);

// Protected routes (Instructor/Admin)
router.post(
  '/',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(createQuizSchema),
  quizController.createQuiz
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(updateQuizSchema),
  quizController.updateQuiz
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  quizController.deleteQuiz
);

router.post(
  '/:id/questions',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(addQuestionSchema),
  quizController.addQuestion
);

// Learner routes
router.post(
  '/:id/start',
  authenticate,
  quizController.startAttempt
);

router.post(
  '/submissions/:submissionId/submit',
  authenticate,
  validate(submitQuizSchema),
  quizController.submitQuiz
);

module.exports = router;