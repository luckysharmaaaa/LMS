/**
 * Role-Based Authorization Middleware
 * Restricts access based on user role
 * @module middlewares/roleMiddleware
 */

const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');
const { ROLE_HIERARCHY } = require('../constants/roleConstants');

/**
 * Require specific role or higher
 * @param {...string} allowedRoles - Allowed roles
 * @returns {function} Express middleware
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ErrorResponse(ERROR_MESSAGES.UNAUTHORIZED, 401)
      );
    }

    const userRole = req.user.role;

    if (!allowedRoles.includes(userRole)) {
      return next(
        new ErrorResponse(ERROR_MESSAGES.FORBIDDEN, 403)
      );
    }

    next();
  };
};

/**
 * Require minimum role level
 * @param {string} minRole - Minimum role (hierarchy-based)
 * @returns {function} Express middleware
 */
const requireMinRole = (minRole) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ErrorResponse(ERROR_MESSAGES.UNAUTHORIZED, 401)
      );
    }

    const userHierarchy = ROLE_HIERARCHY[req.user.role] || 0;
    const minHierarchy = ROLE_HIERARCHY[minRole] || 0;

    if (userHierarchy < minHierarchy) {
      return next(
        new ErrorResponse(ERROR_MESSAGES.FORBIDDEN, 403)
      );
    }

    next();
  };
};

module.exports = {
  authorize,
  requireMinRole
};