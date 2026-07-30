/**
 * Module Routes
 * Defines all module endpoints
 * @module routes/moduleRoutes
 */

const express = require('express');
const moduleController = require('../controllers/moduleController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createModuleSchema,
  updateModuleSchema
} = require('../validators/moduleValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Public routes
router.get('/course/:courseId', moduleController.getModulesByCourse);
router.get('/:id', moduleController.getModuleById);

// Protected routes (Instructor/Admin)
router.post(
  '/',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(createModuleSchema),
  moduleController.createModule
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  validate(updateModuleSchema),
  moduleController.updateModule
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),
  moduleController.deleteModule
);

module.exports = router;