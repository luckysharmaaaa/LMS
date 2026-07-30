/**
 * Wishlist Service
 * Business logic for wishlists
 * @module services/wishlistService
 */

const wishlistRepository = require('../repositories/wishlistRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Get user wishlist
 * @param {string} userId - User ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Wishlist items and pagination
 */
const getUserWishlist = async (userId, options) => {
  try {
    return await wishlistRepository.getUserWishlist(userId, options);
  } catch (error) {
    logger.error('Error getting wishlist:', error);
    throw error;
  }
};

/**
 * Add to wishlist
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Wishlist item
 */
const addToWishlist = async (userId, courseId) => {
  try {
    const isInWishlist = await wishlistRepository.isInWishlist(userId, courseId);

    if (isInWishlist) {
      throw new ErrorResponse(
        'Course already in your wishlist',
        409
      );
    }

    const wishlistItem = await wishlistRepository.addToWishlist(userId, courseId);

    logger.info(`Course ${courseId} added to wishlist of user ${userId}`);

    return wishlistItem;
  } catch (error) {
    logger.error('Error adding to wishlist:', error);
    throw error;
  }
};

/**
 * Remove from wishlist
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<void>}
 */
const removeFromWishlist = async (userId, courseId) => {
  try {
    const isInWishlist = await wishlistRepository.isInWishlist(userId, courseId);

    if (!isInWishlist) {
      throw new ErrorResponse(
        'Course not in your wishlist',
        404
      );
    }

    await wishlistRepository.removeFromWishlist(userId, courseId);

    logger.info(`Course ${courseId} removed from wishlist of user ${userId}`);
  } catch (error) {
    logger.error('Error removing from wishlist:', error);
    throw error;
  }
};

/**
 * Check if course in wishlist
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<boolean>} True if in wishlist
 */
const isInWishlist = async (userId, courseId) => {
  try {
    return await wishlistRepository.isInWishlist(userId, courseId);
  } catch (error) {
    logger.error('Error checking wishlist:', error);
    return false;
  }
};

module.exports = {
  getUserWishlist,
  addToWishlist,
  removeFromWishlist,
  isInWishlist
};