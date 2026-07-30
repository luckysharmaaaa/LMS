/**
 * Validation Middleware
 * Validates request data against Joi schemas
 * @module middlewares/validationMiddleware
 */

const ErrorResponse = require('../utils/errorResponse');

/**
 * Validate request data
 * @param {object} schema - Joi schema
 * @returns {function} Express middleware
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const messages = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return next(
        new ErrorResponse(
          `Validation failed: ${error.details.map((d) => d.message).join(', ')}`,
          400
        )
      );
    }

    req.validatedData = value;
    next();
  };
};

module.exports = {
  validate
};