/**
 * Course Routes
 * Defines all course endpoints
 * @module routes/courseRoutes
 */

const express = require('express');
const courseController = require('../controllers/courseController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize, requireMinRole } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createCourseSchema,
  updateCourseSchema
} = require('../validators/courseValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Public routes
router.get('/', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);

// Instructor/Admin routes
router.get('/instructor/:instructorId', courseController.getInstructorCourses);

router.post(
  '/',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(createCourseSchema),
  courseController.createCourse
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(updateCourseSchema),
  courseController.updateCourse
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  courseController.deleteCourse
);

router.post(
  '/:id/publish',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  courseController.publishCourse
);

router.post(
  '/:id/unpublish',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  courseController.unpublishCourse
);

module.exports = router;