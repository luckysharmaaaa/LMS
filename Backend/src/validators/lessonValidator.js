/**
 * Lesson Validator
 * Joi validation schemas for lesson endpoints
 * @module validators/lessonValidator
 */

const Joi = require('joi');

const createLessonSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .max(2000)
    .trim(),
  moduleId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  lessonType: Joi.string()
    .required()
    .valid('video', 'article', 'pdf', 'code', 'resource', 'external'),
  content: Joi.object({
    videoUrl: Joi.string().optional(),
    videoDuration: Joi.number().optional().min(0),
    text: Joi.string().optional(),
    externalUrl: Joi.string().optional(),
    codeLanguage: Joi.string().optional(),
    codeSnippet: Joi.string().optional(),
    resourceUrl: Joi.string().optional(),
    resourceName: Joi.string().optional()
  }).optional(),
  objectives: Joi.array()
    .items(Joi.string().max(300))
    .optional(),
  displayOrder: Joi.number()
    .required()
    .min(0),
  isFree: Joi.boolean()
    .optional()
    .default(false),
  duration: Joi.number()
    .optional()
    .min(0),
  requiresCompletion: Joi.boolean()
    .optional()
    .default(true)
});

const updateLessonSchema = Joi.object({
  title: Joi.string()
    .optional()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .max(2000)
    .trim(),
  lessonType: Joi.string()
    .optional()
    .valid('video', 'article', 'pdf', 'code', 'resource', 'external'),
  content: Joi.object().optional(),
  objectives: Joi.array()
    .items(Joi.string().max(300))
    .optional(),
  displayOrder: Joi.number()
    .optional()
    .min(0),
  isFree: Joi.boolean()
    .optional(),
  duration: Joi.number()
    .optional()
    .min(0),
  isPublished: Joi.boolean()
    .optional(),
  requiresCompletion: Joi.boolean()
    .optional()
}).min(1);

module.exports = {
  createLessonSchema,
  updateLessonSchema
};