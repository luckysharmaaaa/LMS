/**
 * Wishlist Validator
 * Joi validation schemas for wishlist endpoints
 * @module validators/wishlistValidator
 */

const Joi = require('joi');

const addToWishlistSchema = Joi.object({
  courseId: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/)
});

module.exports = {
  addToWishlistSchema
};