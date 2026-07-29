/**
 * Module Validator
 * Joi validation schemas for module endpoints
 * @module validators/moduleValidator
 */

const Joi = require('joi');

const createModuleSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .max(1000)
    .trim(),
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  displayOrder: Joi.number()
    .required()
    .min(0)
});

const updateModuleSchema = Joi.object({
  title: Joi.string()
    .optional()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .max(1000)
    .trim(),
  displayOrder: Joi.number()
    .optional()
    .min(0),
  isPublished: Joi.boolean()
    .optional()
}).min(1);

module.exports = {
  createModuleSchema,
  updateModuleSchema
};