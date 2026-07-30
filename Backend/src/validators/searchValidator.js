/**
 * Search Validator
 * Joi validation schemas for search endpoints
 * @module validators/searchValidator
 */

const Joi = require('joi');

const advancedSearchSchema = Joi.object({
  query: Joi.string()
    .optional()
    .max(200)
    .trim(),
  type: Joi.string()
    .optional()
    .valid('course', 'instructor', 'category'),
  category: Joi.string()
    .optional()
    .pattern(/^[0-9a-fA-F]{24}$/),
  level: Joi.string()
    .optional()
    .valid('beginner', 'intermediate', 'advanced'),
  minPrice: Joi.number()
    .optional()
    .min(0),
  maxPrice: Joi.number()
    .optional()
    .min(0),
  minRating: Joi.number()
    .optional()
    .min(0)
    .max(5),
  maxRating: Joi.number()
    .optional()
    .min(0)
    .max(5),
  duration: Joi.object({
    min: Joi.number().optional().min(0),
    max: Joi.number().optional().min(0)
  }).optional(),
  sortBy: Joi.string()
    .optional()
    .valid('relevance', 'rating', 'price', 'students', 'newest'),
  page: Joi.number()
    .optional()
    .min(1)
    .default(1),
  limit: Joi.number()
    .optional()
    .min(1)
    .max(100)
    .default(10)
});

module.exports = {
  advancedSearchSchema
};