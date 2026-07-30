/**
 * User Controller
 * Handles user endpoints
 * @module controllers/userController
 */

const userService = require('../services/userService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get current user
 * GET /api/users/me
 */
const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.user.userId);

  new SuccessResponse(user, 'User retrieved successfully', 200).send(res);
});

/**
 * Get all users (Admin only)
 * GET /api/users
 */
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search = '', role = null, status = null } =
    req.query;

  const result = await userService.getAllUsers({
    page: parseInt(page),
    limit: parseInt(limit),
    search,
    role,
    status
  });

  new SuccessResponse(result, 'Users retrieved successfully', 200).send(res);
});

/**
 * Get user by ID (Admin only)
 * GET /api/users/:id
 */
const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const user = await userService.getUserById(id);

  new SuccessResponse(user, 'User retrieved successfully', 200).send(res);
});

/**
 * Update profile
 * PUT /api/users/profile
 */
const updateProfile = asyncHandler(async (req, res) => {
  const updateData = req.validatedData;

  const user = await userService.updateProfile(req.user.userId, updateData);

  logger.info(`Profile updated for user: ${req.user.userId}`);

  new SuccessResponse(user, 'Profile updated successfully', 200).send(res);
});

/**
 * Update preferences
 * PUT /api/users/preferences
 */
const updatePreferences = asyncHandler(async (req, res) => {
  const preferences = req.validatedData;

  const user = await userService.updatePreferences(req.user.userId, preferences);

  logger.info(`Preferences updated for user: ${req.user.userId}`);

  new SuccessResponse(user, 'Preferences updated successfully', 200).send(res);
});

/**
 * Change password
 * POST /api/users/change-password
 */
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.validatedData;

  await userService.changePassword(
    req.user.userId,
    currentPassword,
    newPassword
  );

  logger.info(`Password changed for user: ${req.user.userId}`);

  new SuccessResponse(
    null,
    'Password changed successfully',
    200
  ).send(res);
});

/**
 * Ban user (Admin only)
 * POST /api/users/:id/ban
 */
const banUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;

  const user = await userService.banUser(id, reason);

  logger.info(`User banned: ${id}`);

  new SuccessResponse(user, 'User banned successfully', 200).send(res);
});

/**
 * Unban user (Admin only)
 * POST /api/users/:id/unban
 */
const unbanUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const user = await userService.unbanUser(id);

  logger.info(`User unbanned: ${id}`);

  new SuccessResponse(user, 'User unbanned successfully', 200).send(res);
});

module.exports = {
  getCurrentUser,
  getAllUsers,
  getUserById,
  updateProfile,
  updatePreferences,
  changePassword,
  banUser,
  unbanUser
};