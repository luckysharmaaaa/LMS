/**
 * Authentication Middleware
 * Verifies JWT tokens and attaches user to request
 * @module middlewares/authMiddleware
 */

const jwtUtils = require('../utils/jwtUtils');
const ErrorResponse = require('../utils/errorResponse');
const logger = require('../config/logger');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Authenticate JWT token
 * @param {object} req - Express request
 * @param {object} res - Express response
 * @param {function} next - Next middleware
 */
const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return next(
        new ErrorResponse(ERROR_MESSAGES.UNAUTHORIZED, 401)
      );
    }

    const decoded = jwtUtils.verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    next(
      new ErrorResponse(
        error.message === 'jwt expired'
          ? ERROR_MESSAGES.TOKEN_EXPIRED
          : ERROR_MESSAGES.INVALID_TOKEN,
        401
      )
    );
  }
};

module.exports = {
  authenticate
};