/**
 * Authentication Routes
 * Defines all authentication endpoints
 * @module routes/authRoutes
 */

const express = require('express');
const authController = require('../controllers/authController');
const { validate } = require('../middlewares/validationMiddleware');
const { authenticate } = require('../middlewares/authMiddleware');
const {
  registerSchema,
  loginSchema,
  refreshTokenSchema
} = require('../validators/authValidator');

const router = express.Router();

// Public routes
router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh', validate(refreshTokenSchema), authController.refreshToken);

// Protected routes
router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, authController.getCurrentUser);

module.exports = router;