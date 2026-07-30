/**
 * Analytics Validator
 * Joi validation schemas for analytics endpoints
 * @module validators/analyticsValidator
 */

const Joi = require('joi');

const analyticsQuerySchema = Joi.object({
  startDate: Joi.date()
    .optional(),
  endDate: Joi.date()
    .optional(),
  period: Joi.string()
    .optional()
    .valid('daily', 'weekly', 'monthly', 'yearly')
    .default('daily'),
  metric: Joi.string()
    .optional()
    .valid('enrollment', 'completion', 'revenue', 'engagement'),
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
  analyticsQuerySchema
};