/**
 * Payment Validator
 * Joi validation schemas for payment endpoints
 * @module validators/paymentValidator
 */

const Joi = require('joi');

const createPaymentIntentSchema = Joi.object({
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  couponCode: Joi.string()
    .optional()
    .trim(),
  paymentMethod: Joi.string()
    .optional()
    .valid('card', 'stripe')
    .default('card')
});

const confirmPaymentSchema = Joi.object({
  paymentIntentId: Joi.string()
    .required(),
  paymentMethodId: Joi.string()
    .optional()
});

const refundPaymentSchema = Joi.object({
  paymentId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/),
  reason: Joi.string()
    .required()
    .min(10)
    .max(500)
});

module.exports = {
  createPaymentIntentSchema,
  confirmPaymentSchema,
  refundPaymentSchema
};