/**
 * Course Validator
 * Joi validation schemas for course endpoints
 * @module validators/courseValidator
 */

const Joi = require('joi');

const createCourseSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(5)
    .max(200)
    .trim(),
  subtitle: Joi.string()
    .optional()
    .max(500)
    .trim(),
  description: Joi.string()
    .required()
    .min(20)
    .trim(),
  category: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  level: Joi.string()
    .valid('beginner', 'intermediate', 'advanced')
    .default('beginner'),
  language: Joi.string()
    .default('en'),
  price: Joi.number()
    .min(0)
    .default(0),
  duration: Joi.object({
    value: Joi.number().required().min(0),
    unit: Joi.string().valid('hours', 'weeks').required()
  }).optional(),
  tags: Joi.array()
    .items(Joi.string().trim())
    .optional(),
  isPaid: Joi.boolean()
    .default(false)
});

const updateCourseSchema = Joi.object({
  title: Joi.string()
    .optional()
    .min(5)
    .max(200)
    .trim(),
  subtitle: Joi.string()
    .optional()
    .max(500)
    .trim(),
  description: Joi.string()
    .optional()
    .min(20)
    .trim(),
  category: Joi.string()
    .optional()
    .pattern(/^[0-9a-fA-F]{24}$/),
  level: Joi.string()
    .optional()
    .valid('beginner', 'intermediate', 'advanced'),
  language: Joi.string()
    .optional(),
  price: Joi.number()
    .optional()
    .min(0),
  duration: Joi.object({
    value: Joi.number().required().min(0),
    unit: Joi.string().valid('hours', 'weeks').required()
  }).optional(),
  tags: Joi.array()
    .items(Joi.string().trim())
    .optional(),
  isPaid: Joi.boolean()
    .optional()
}).min(1);

const publishCourseSchema = Joi.object({
  publish: Joi.boolean().required()
});

const paginationSchema = Joi.object({
  page: Joi.number()
    .optional()
    .min(1)
    .default(1),
  limit: Joi.number()
    .optional()
    .min(1)
    .max(100)
    .default(10),
  search: Joi.string()
    .optional()
    .trim(),
  category: Joi.string()
    .optional(),
  level: Joi.string()
    .optional()
    .valid('beginner', 'intermediate', 'advanced'),
  status: Joi.string()
    .optional()
    .valid('draft', 'published', 'archived'),
  sortBy: Joi.string()
    .optional()
    .valid('createdAt', 'title', 'price', 'enrollmentCount'),
  sortOrder: Joi.string()
    .optional()
    .valid('asc', 'desc')
    .default('desc')
});

module.exports = {
  createCourseSchema,
  updateCourseSchema,
  publishCourseSchema,
  paginationSchema
};