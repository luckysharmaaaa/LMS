/**
 * User Routes
 * Defines all user endpoints
 * @module routes/userRoutes
 */

const express = require('express');
const userController = require('../controllers/userController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  updateProfileSchema,
  updatePreferencesSchema,
  changePasswordSchema
} = require('../validators/userValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Protected routes (all authenticated users)
router.get('/me', authenticate, userController.getCurrentUser);

router.put(
  '/profile',
  authenticate,
  validate(updateProfileSchema),
  userController.updateProfile
);

router.put(
  '/preferences',
  authenticate,
  validate(updatePreferencesSchema),
  userController.updatePreferences
);

router.post(
  '/change-password',
  authenticate,
  validate(changePasswordSchema),
  userController.changePassword
);

// Admin routes
router.get('/', authenticate, authorize(ROLES.ADMIN), userController.getAllUsers);

router.get(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  userController.getUserById
);

router.post(
  '/:id/ban',
  authenticate,
  authorize(ROLES.ADMIN),
  userController.banUser
);

router.post(
  '/:id/unban',
  authenticate,
  authorize(ROLES.ADMIN),
  userController.unbanUser
);

module.exports = router;