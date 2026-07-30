/**
 * Authentication Service
 * Business logic for authentication operations
 * @module services/authService
 */

const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');
const { hashPassword, comparePassword } = require('../utils/passwordUtils');
const { generateTokenPair } = require('../utils/jwtUtils');
const logger = require('../config/logger');
const { ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../constants/errorMessages');

/**
 * Register a new user
 * @param {object} userData - User registration data
 * @returns {Promise<object>} User and tokens
 */
const registerUser = async (userData) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new ErrorResponse(
        ERROR_MESSAGES.USER_ALREADY_EXISTS,
        409
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(userData.password);

    // Create user
    const user = new User({
      ...userData,
      password: hashedPassword,
      status: 'active'
    });

    await user.save();

    logger.info(`User registered: ${user.email}`);

    // Generate tokens
    const tokens = generateTokenPair(user);

    return {
      user: user.toJSON(),
      tokens,
      message: SUCCESS_MESSAGES.REGISTRATION_SUCCESS
    };
  } catch (error) {
    logger.error('Registration error:', error);
    throw error;
  }
};

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<object>} User and tokens
 */
const loginUser = async (email, password) => {
  try {
    // Find user with password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new ErrorResponse(
        ERROR_MESSAGES.INVALID_CREDENTIALS,
        401
      );
    }

    // Check password
    const isPasswordValid = await comparePassword(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new ErrorResponse(
        ERROR_MESSAGES.INVALID_CREDENTIALS,
        401
      );
    }

    // Check if user is active
    if (!user.isActive || user.isBanned) {
      throw new ErrorResponse(
        'User account is inactive or banned',
        403
      );
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    logger.info(`User logged in: ${user.email}`);

    // Generate tokens
    const tokens = generateTokenPair(user);

    return {
      user: user.toJSON(),
      tokens,
      message: SUCCESS_MESSAGES.LOGIN_SUCCESS
    };
  } catch (error) {
    logger.error('Login error:', error);
    throw error;
  }
};

/**
 * Refresh access token
 * @param {string} refreshToken - Refresh token
 * @returns {Promise<object>} New tokens
 */
const refreshAccessToken = async (refreshToken) => {
  try {
    const jwtUtils = require('../utils/jwtUtils');
    const env = require('../config/environment');

    // Verify refresh token
    const decoded = jwtUtils.verifyToken(
      refreshToken,
      env.JWT_REFRESH_SECRET
    );

    // Find user
    const user = await User.findById(decoded.userId);

    if (!user || !user.isActive) {
      throw new ErrorResponse(
        ERROR_MESSAGES.INVALID_TOKEN,
        401
      );
    }

    // Generate new token pair
    const tokens = generateTokenPair(user);

    logger.info(`Token refreshed for user: ${user.email}`);

    return {
      tokens,
      message: 'Token refreshed successfully'
    };
  } catch (error) {
    logger.error('Token refresh error:', error);
    throw error;
  }
};

/**
 * Logout user
 * @param {string} userId - User ID
 * @returns {Promise<object>} Success message
 */
const logoutUser = async (userId) => {
  try {
    logger.info(`User logged out: ${userId}`);

    return {
      message: SUCCESS_MESSAGES.LOGOUT_SUCCESS
    };
  } catch (error) {
    logger.error('Logout error:', error);
    throw error;
  }
};

/**
 * Get user by ID
 * @param {string} userId - User ID
 * @returns {Promise<object>} User object
 */
const getUserById = async (userId) => {
  try {
    const user = await User.findById(userId);

    if (!user) {
      throw new ErrorResponse(
        ERROR_MESSAGES.USER_NOT_FOUND,
        404
      );
    }

    return user;
  } catch (error) {
    logger.error('Get user error:', error);
    throw error;
  }
};

module.exports = {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  getUserById
};