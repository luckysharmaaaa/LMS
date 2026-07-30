/**
 * Assignment Routes
 * Defines all assignment endpoints
 * @module routes/assignmentRoutes
 */

const express = require('express');
const assignmentController = require('../controllers/assignmentController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createAssignmentSchema,
  updateAssignmentSchema,
  submitAssignmentSchema,
  gradeAssignmentSchema
} = require('../validators/assignmentValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Public routes
router.get('/:id', assignmentController.getAssignmentById);
router.get('/lesson/:lessonId', assignmentController.getAssignmentsByLesson);

// Protected routes (Instructor/Admin)
router.post(
  '/',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(createAssignmentSchema),
  assignmentController.createAssignment
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(updateAssignmentSchema),
  assignmentController.updateAssignment
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  assignmentController.deleteAssignment
);

router.get(
  '/:id/submissions/pending',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  assignmentController.getPendingSubmissions
);

// Learner routes
router.get(
  '/:assignmentId/submission',
  authenticate,
  assignmentController.getUserSubmission
);

router.post(
  '/:id/submit',
  authenticate,
  validate(submitAssignmentSchema),
  assignmentController.submitAssignment
);

router.post(
  '/submissions/:submissionId/grade',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(gradeAssignmentSchema),
  assignmentController.gradeSubmission
);

module.exports = router;