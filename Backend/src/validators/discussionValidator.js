/**
 * Discussion Validator
 * Joi validation schemas for discussion endpoints
 * @module validators/discussionValidator
 */

const Joi = require('joi');

const createDiscussionSchema = Joi.object({
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  lessonId: Joi.string()
    .optional()
    .pattern(/^[0-9a-fA-F]{24}$/),
  title: Joi.string()
    .required()
    .min(5)
    .max(200)
    .trim(),
  message: Joi.string()
    .required()
    .min(10)
    .max(5000)
    .trim(),
  discussionType: Joi.string()
    .optional()
    .valid('question', 'comment', 'announcement')
    .default('question')
});

const replyDiscussionSchema = Joi.object({
  message: Joi.string()
    .required()
    .min(10)
    .max(5000)
    .trim()
});

module.exports = {
  createDiscussionSchema,
  replyDiscussionSchema
};