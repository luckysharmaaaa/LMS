/**
 * Authentication Controller
 * Handles authentication endpoints
 * @module controllers/authController
 */

const authService = require('../services/authService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Register user
 * POST /api/auth/register
 */
const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, role, acceptTerms } =
    req.validatedData;

  const result = await authService.registerUser({
    firstName,
    lastName,
    email,
    password,
    role: role || 'learner',
    acceptTerms
  });

  new SuccessResponse(
    {
      user: result.user,
      accessToken: result.tokens.accessToken,
      refreshToken: result.tokens.refreshToken
    },
    result.message,
    201
  ).send(res);
});

/**
 * Login user
 * POST /api/auth/login
 */
const login = asyncHandler(async (req, res) => {
  const { email, password, rememberMe } = req.validatedData;

  const result = await authService.loginUser(email, password);

  // Set refresh token as HTTP-only cookie if remember me is true
  if (rememberMe) {
    res.cookie('refreshToken', result.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
  }

  new SuccessResponse(
    {
      user: result.user,
      accessToken: result.tokens.accessToken,
      refreshToken: result.tokens.refreshToken
    },
    result.message,
    200
  ).send(res);
});

/**
 * Refresh token
 * POST /api/auth/refresh
 */
const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.validatedData;

  const result = await authService.refreshAccessToken(refreshToken);

  new SuccessResponse(
    {
      accessToken: result.tokens.accessToken,
      refreshToken: result.tokens.refreshToken
    },
    result.message,
    200
  ).send(res);
});

/**
 * Logout user
 * POST /api/auth/logout
 */
const logout = asyncHandler(async (req, res) => {
  const result = await authService.logoutUser(req.user.userId);

  res.clearCookie('refreshToken');

  new SuccessResponse(
    null,
    result.message,
    200
  ).send(res);
});

/**
 * Get current user
 * GET /api/auth/me
 */
const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.user.userId);

  new SuccessResponse(
    { user: user.toJSON() },
    'User retrieved successfully',
    200
  ).send(res);
});

module.exports = {
  register,
  login,
  refreshToken,
  logout,
  getCurrentUser
};