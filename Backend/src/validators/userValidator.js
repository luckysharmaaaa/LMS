/**
 * User Validator
 * Joi validation schemas for user endpoints
 * @module validators/userValidator
 */

const Joi = require('joi');

const updateProfileSchema = Joi.object({
  firstName: Joi.string()
    .optional()
    .min(2)
    .max(50)
    .trim(),
  lastName: Joi.string()
    .optional()
    .min(2)
    .max(50)
    .trim(),
  bio: Joi.string()
    .optional()
    .max(500)
    .trim(),
  phone: Joi.string()
    .optional()
    .pattern(/^[0-9+\-\s()]*$/),
  country: Joi.string()
    .optional()
    .trim(),
  city: Joi.string()
    .optional()
    .trim(),
  socialLinks: Joi.object({
    linkedIn: Joi.string().optional(),
    twitter: Joi.string().optional(),
    github: Joi.string().optional(),
    website: Joi.string().optional()
  }).optional()
}).min(1);

const updatePreferencesSchema = Joi.object({
  theme: Joi.string()
    .valid('light', 'dark')
    .optional(),
  language: Joi.string()
    .optional(),
  emailNotifications: Joi.boolean()
    .optional(),
  pushNotifications: Joi.boolean()
    .optional(),
  courseUpdates: Joi.boolean()
    .optional()
}).min(1);

const changePasswordSchema = Joi.object({
  currentPassword: Joi.string()
    .required(),
  newPassword: Joi.string()
    .required()
    .min(8)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .pattern(/[!@#$%^&*]/),
  confirmPassword: Joi.string()
    .required()
    .valid(Joi.ref('newPassword'))
});

module.exports = {
  updateProfileSchema,
  updatePreferencesSchema,
  changePasswordSchema
};