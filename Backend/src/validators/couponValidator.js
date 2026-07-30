/**
 * Coupon Validator
 * Joi validation schemas for coupon endpoints
 * @module validators/couponValidator
 */

const Joi = require('joi');

const createCouponSchema = Joi.object({
  code: Joi.string()
    .required()
    .uppercase()
    .alphanum()
    .length(8)
    .trim(),
  description: Joi.string()
    .optional()
    .max(500)
    .trim(),
  discountType: Joi.string()
    .required()
    .valid('percentage', 'fixed'),
  discountValue: Joi.number()
    .required()
    .min(0),
  maxDiscountAmount: Joi.number()
    .optional()
    .min(0),
  maxUsage: Joi.number()
    .optional()
    .min(1),
  maxUsagePerUser: Joi.number()
    .optional()
    .min(1)
    .default(1),
  validFrom: Joi.date()
    .required(),
  validUntil: Joi.date()
    .required()
    .greater(Joi.ref('validFrom')),
  applicableTo: Joi.string()
    .optional()
    .valid('all_courses', 'specific_courses', 'specific_category')
    .default('all_courses'),
  applicableCourses: Joi.array()
    .items(Joi.string().pattern(/^[0-9a-fA-F]{24}$/))
    .optional(),
  applicableCategories: Joi.array()
    .items(Joi.string().pattern(/^[0-9a-fA-F]{24}$/))
    .optional(),
  minPurchaseAmount: Joi.number()
    .optional()
    .min(0)
    .default(0),
  applicableRoles: Joi.array()
    .items(Joi.string().valid('admin', 'instructor', 'learner'))
    .optional(),
  newUsersOnly: Joi.boolean()
    .optional()
    .default(false),
  isPublic: Joi.boolean()
    .optional()
    .default(true)
});

const updateCouponSchema = Joi.object({
  description: Joi.string()
    .optional()
    .max(500)
    .trim(),
  maxUsage: Joi.number()
    .optional()
    .min(1),
  validUntil: Joi.date()
    .optional(),
  isActive: Joi.boolean()
    .optional(),
  isPublic: Joi.boolean()
    .optional()
}).min(1);

const validateCouponSchema = Joi.object({
  couponCode: Joi.string()
    .required()
    .uppercase()
    .trim(),
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/)
});

module.exports = {
  createCouponSchema,
  updateCouponSchema,
  validateCouponSchema
};