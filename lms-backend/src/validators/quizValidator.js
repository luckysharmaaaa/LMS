/**
 * Quiz Validator
 * Joi validation schemas for quiz endpoints
 * @module validators/quizValidator
 */

const Joi = require('joi');

const createQuizSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .max(1000)
    .trim(),
  lessonId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  moduleId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  timeLimit: Joi.number()
    .optional()
    .min(0),
  passingScore: Joi.number()
    .optional()
    .min(0)
    .max(100)
    .default(60),
  allowRetake: Joi.boolean()
    .optional()
    .default(true),
  maxAttempts: Joi.number()
    .optional()
    .min(1),
  showCorrectAnswers: Joi.boolean()
    .optional()
    .default(true),
  shuffleQuestions: Joi.boolean()
    .optional()
    .default(false),
  shuffleOptions: Joi.boolean()
    .optional()
    .default(false)
});

const updateQuizSchema = Joi.object({
  title: Joi.string()
    .optional()
    .min(3)
    .max(200)
    .trim(),
  description: Joi.string()
    .optional()
    .max(1000)
    .trim(),
  timeLimit: Joi.number()
    .optional()
    .min(0),
  passingScore: Joi.number()
    .optional()
    .min(0)
    .max(100),
  allowRetake: Joi.boolean()
    .optional(),
  maxAttempts: Joi.number()
    .optional()
    .min(1),
  showCorrectAnswers: Joi.boolean()
    .optional(),
  isPublished: Joi.boolean()
    .optional()
}).min(1);

const addQuestionSchema = Joi.object({
  questionType: Joi.string()
    .required()
    .valid('mcq', 'multiple_correct', 'short_answer', 'essay'),
  questionText: Joi.string()
    .required()
    .min(10),
  description: Joi.string()
    .optional(),
  imageUrl: Joi.string()
    .optional(),
  options: Joi.array()
    .items(
      Joi.object({
        text: Joi.string().required(),
        isCorrect: Joi.boolean().required(),
        explanation: Joi.string().optional()
      })
    )
    .when('questionType', {
      is: Joi.string().valid('mcq', 'multiple_correct'),
      then: Joi.required().min(2),
      otherwise: Joi.optional()
    }),
  correctAnswer: Joi.string()
    .optional(),
  marks: Joi.number()
    .optional()
    .min(0)
    .default(1),
  difficulty: Joi.string()
    .optional()
    .valid('easy', 'medium', 'hard')
    .default('medium')
});

const submitQuizSchema = Joi.object({
  answers: Joi.array()
    .items(
      Joi.object({
        questionId: Joi.string()
          .required()
          .pattern(/^[0-9a-fA-F]{24}$/),
        selectedOptions: Joi.array()
          .items(Joi.string())
          .optional(),
        shortAnswer: Joi.string()
          .optional(),
        essayAnswer: Joi.string()
          .optional()
      })
    )
    .required()
});

module.exports = {
  createQuizSchema,
  updateQuizSchema,
  addQuestionSchema,
  submitQuizSchema
};