/**
 * User Service
 * Business logic for user operations
 * @module services/userService
 */

const userRepository = require('../repositories/userRepository');
const { hashPassword, comparePassword } = require('../utils/passwordUtils');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Get user by ID
 * @param {string} userId - User ID
 * @returns {Promise<object>} User
 */
const getUserById = async (userId) => {
  try {
    return await userRepository.findUserById(userId);
  } catch (error) {
    logger.error('Error getting user:', error);
    throw error;
  }
};

/**
 * Get all users
 * @param {object} options - Query options
 * @returns {Promise<object>} Users and pagination
 */
const getAllUsers = async (options) => {
  try {
    return await userRepository.findUsers(options);
  } catch (error) {
    logger.error('Error getting users:', error);
    throw error;
  }
};

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {object} profileData - Profile data
 * @returns {Promise<object>} Updated user
 */
const updateProfile = async (userId, profileData) => {
  try {
    return await userRepository.updateUser(userId, profileData);
  } catch (error) {
    logger.error('Error updating profile:', error);
    throw error;
  }
};

/**
 * Update user preferences
 * @param {string} userId - User ID
 * @param {object} preferences - Preferences data
 * @returns {Promise<object>} Updated user
 */
const updatePreferences = async (userId, preferences) => {
  try {
    return await userRepository.updatePreferences(userId, preferences);
  } catch (error) {
    logger.error('Error updating preferences:', error);
    throw error;
  }
};

/**
 * Change password
 * @param {string} userId - User ID
 * @param {string} currentPassword - Current password
 * @param {string} newPassword - New password
 * @returns {Promise<object>} Updated user
 */
const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    const user = await userRepository.findUserById(userId);

    // Get user with password
    const User = require('../models/User');
    const userWithPassword = await User.findById(userId).select('+password');

    // Verify current password
    const isPasswordValid = await comparePassword(
      currentPassword,
      userWithPassword.password
    );

    if (!isPasswordValid) {
      throw new ErrorResponse(
        'Current password is incorrect',
        401
      );
    }

    // Hash new password
    const hashedPassword = await hashPassword(newPassword);

    user.password = hashedPassword;
    user.lastPasswordChange = new Date();
    await user.save();

    logger.info(`Password changed for user: ${userId}`);

    return user;
  } catch (error) {
    logger.error('Error changing password:', error);
    throw error;
  }
};

/**
 * Ban user
 * @param {string} userId - User ID
 * @param {string} reason - Ban reason
 * @returns {Promise<object>} Updated user
 */
const banUser = async (userId, reason) => {
  try {
    return await userRepository.banUser(userId, reason);
  } catch (error) {
    logger.error('Error banning user:', error);
    throw error;
  }
};

/**
 * Unban user
 * @param {string} userId - User ID
 * @returns {Promise<object>} Updated user
 */
const unbanUser = async (userId) => {
  try {
    return await userRepository.unbanUser(userId);
  } catch (error) {
    logger.error('Error unbanning user:', error);
    throw error;
  }
};

module.exports = {
  getUserById,
  getAllUsers,
  updateProfile,
  updatePreferences,
  changePassword,
  banUser,
  unbanUser
};