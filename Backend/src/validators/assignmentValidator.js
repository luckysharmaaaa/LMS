/**
 * Assignment Validator
 * Joi validation schemas for assignment endpoints
 * @module validators/assignmentValidator
 */

const Joi = require('joi');

const createAssignmentSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .required()
    .min(20),
  instructions: Joi.string()
    .optional(),
  lessonId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  moduleId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  dueDate: Joi.date()
    .required(),
  totalMarks: Joi.number()
    .optional()
    .min(0)
    .default(100),
  passingMarks: Joi.number()
    .optional()
    .min(0)
    .default(40),
  allowFileUpload: Joi.boolean()
    .optional()
    .default(true),
  allowedFileTypes: Joi.array()
    .items(Joi.string())
    .optional(),
  maxFileSize: Joi.number()
    .optional()
    .min(0),
  allowLateSubmission: Joi.boolean()
    .optional()
    .default(true),
  latePenalty: Joi.number()
    .optional()
    .min(0)
    .max(100)
    .default(0)
});

const updateAssignmentSchema = Joi.object({
  title: Joi.string()
    .optional()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .min(20),
  instructions: Joi.string()
    .optional(),
  dueDate: Joi.date()
    .optional(),
  totalMarks: Joi.number()
    .optional()
    .min(0),
  passingMarks: Joi.number()
    .optional()
    .min(0),
  allowFileUpload: Joi.boolean()
    .optional(),
  allowLateSubmission: Joi.boolean()
    .optional(),
  latePenalty: Joi.number()
    .optional()
    .min(0)
    .max(100),
  isPublished: Joi.boolean()
    .optional()
}).min(1);

const submitAssignmentSchema = Joi.object({
  textSubmission: Joi.string()
    .optional(),
  files: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().required(),
        url: Joi.string().required(),
        fileType: Joi.string().optional(),
        fileSize: Joi.number().optional()
      })
    )
    .optional()
});

const gradeAssignmentSchema = Joi.object({
  earnedMarks: Joi.number()
    .required()
    .min(0),
  feedback: Joi.string()
    .optional(),
  comments: Joi.array()
    .items(Joi.string())
    .optional()
});

module.exports = {
  createAssignmentSchema,
  updateAssignmentSchema,
  submitAssignmentSchema,
  gradeAssignmentSchema
};