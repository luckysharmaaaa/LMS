/**
 * Category Validator
 * Joi validation schemas for category endpoints
 * @module validators/categoryValidator
 */

const Joi = require('joi');

const createCategorySchema = Joi.object({
  name: Joi.string()
    .required()
    .min(3)
    .max(100)
    .trim(),
  description: Joi.string()
    .optional()
    .max(500)
    .trim(),
  icon: Joi.string()
    .optional()
    .trim(),
  color: Joi.string()
    .optional()
    .pattern(/^#[0-9A-Fa-f]{6}$/),
  parentCategory: Joi.string()
    .optional()
    .pattern(/^[0-9a-fA-F]{24}$/),
  displayOrder: Joi.number()
    .optional()
    .min(0),
  metaDescription: Joi.string()
    .optional()
    .max(160)
    .trim(),
  metaKeywords: Joi.array()
    .items(Joi.string().trim())
    .optional()
});

const updateCategorySchema = Joi.object({
  name: Joi.string()
    .optional()
    .min(3)
    .max(100)
    .trim(),
  description: Joi.string()
    .optional()
    .max(500)
    .trim(),
  icon: Joi.string()
    .optional()
    .trim(),
  color: Joi.string()
    .optional()
    .pattern(/^#[0-9A-Fa-f]{6}$/),
  parentCategory: Joi.string()
    .optional()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .allow(null),
  displayOrder: Joi.number()
    .optional()
    .min(0),
  isActive: Joi.boolean()
    .optional(),
  metaDescription: Joi.string()
    .optional()
    .max(160)
    .trim(),
  metaKeywords: Joi.array()
    .items(Joi.string().trim())
    .optional()
}).min(1);

module.exports = {
  createCategorySchema,
  updateCategorySchema
};