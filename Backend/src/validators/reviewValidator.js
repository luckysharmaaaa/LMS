/**
 * Review Validator
 * Joi validation schemas for review endpoints
 * @module validators/reviewValidator
 */

const Joi = require('joi');

const createReviewSchema = Joi.object({
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  title: Joi.string()
    .required()
    .min(5)
    .max(100)
    .trim(),
  comment: Joi.string()
    .required()
    .min(20)
    .max(2000)
    .trim(),
  rating: Joi.number()
    .required()
    .min(1)
    .max(5)
    .valid(1, 2, 3, 4, 5),
  contentQuality: Joi.number()
    .optional()
    .min(1)
    .max(5),
  instructorQuality: Joi.number()
    .optional()
    .min(1)
    .max(5),
  valueMoney: Joi.number()
    .optional()
    .min(1)
    .max(5),
  paceOfCourse: Joi.number()
    .optional()
    .min(1)
    .max(5)
});

const updateReviewSchema = Joi.object({
  title: Joi.string()
    .optional()
    .min(5)
    .max(100)
    .trim(),
  comment: Joi.string()
    .optional()
    .min(20)
    .max(2000)
    .trim(),
  rating: Joi.number()
    .optional()
    .min(1)
    .max(5)
    .valid(1, 2, 3, 4, 5),
  contentQuality: Joi.number()
    .optional()
    .min(1)
    .max(5),
  instructorQuality: Joi.number()
    .optional()
    .min(1)
    .max(5),
  valueMoney: Joi.number()
    .optional()
    .min(1)
    .max(5),
  paceOfCourse: Joi.number()
    .optional()
    .min(1)
    .max(5)
}).min(1);

module.exports = {
  createReviewSchema,
  updateReviewSchema
};