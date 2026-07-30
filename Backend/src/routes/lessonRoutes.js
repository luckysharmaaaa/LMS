/**
 * Lesson Routes
 * Defines all lesson endpoints
 * @module routes/lessonRoutes
 */

const express = require('express');
const lessonController = require('../controllers/lessonController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createLessonSchema,
  updateLessonSchema
} = require('../validators/lessonValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Public routes
router.get('/module/:moduleId', lessonController.getLessonsByModule);
router.get('/:id', lessonController.getLessonById);

// Protected routes (Instructor/Admin)
router.post(
  '/',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(createLessonSchema),
  lessonController.createLesson
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(updateLessonSchema),
  lessonController.updateLesson
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  lessonController.deleteLesson
);

module.exports = router;