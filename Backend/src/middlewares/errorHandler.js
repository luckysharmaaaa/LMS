/**
 * Global Error Handler Middleware
 * Centralizes error handling across the application
 * @module middlewares/errorHandler
 */

const logger = require('../config/logger');
const env = require('../config/environment');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Global error handler middleware
 * @param {Error} error - Error object
 * @param {object} req - Express request
 * @param {object} res - Express response
 * @param {function} next - Next middleware
 */
const errorHandler = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.message = error.message || ERROR_MESSAGES.INTERNAL_ERROR;

  // Log error
  logger.error({
    statusCode: error.statusCode,
    message: error.message,
    path: req.path,
    method: req.method,
    userId: req.user?.userId,
    stack: env.isDevelopment ? error.stack : undefined
  });

  // MongoDB validation error
  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors)
      .map((err) => err.message)
      .join(', ');
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: `Validation error: ${message}`,
      data: null
    });
  }

  // MongoDB duplicate key error
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    return res.status(409).json({
      success: false,
      statusCode: 409,
      message: `${field} already exists`,
      data: null
    });
  }

  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      statusCode: 401,
      message: ERROR_MESSAGES.INVALID_TOKEN,
      data: null
    });
  }

  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      statusCode: 401,
      message: ERROR_MESSAGES.TOKEN_EXPIRED,
      data: null
    });
  }

  // Operational error
  if (error.isOperational) {
    return res.status(error.statusCode).json({
      success: false,
      statusCode: error.statusCode,
      message: error.message,
      data: null,
      ...(env.isDevelopment && { stack: error.stack })
    });
  }

  // Programming error or unknown error
  res.status(500).json({
    success: false,
    statusCode: 500,
    message: ERROR_MESSAGES.INTERNAL_ERROR,
    data: null,
    ...(env.isDevelopment && { stack: error.stack })
  });
};

/**
 * Async error wrapper
 * Wraps async route handlers to catch errors
 * @param {function} fn - Express route handler
 * @returns {function} Wrapped handler
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  errorHandler,
  asyncHandler
};