/**
 * Wishlist Repository
 * Data access layer for wishlists
 * @module repositories/wishlistRepository
 */

const Wishlist = require('../models/Wishlist');

/**
 * Get user wishlist
 * @param {string} userId - User ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Wishlist items and pagination
 */
const getUserWishlist = async (userId, options = {}) => {
  const {
    page = 1,
    limit = 10
  } = options;

  const skip = (page - 1) * limit;

  const wishlistItems = await Wishlist.find({ user: userId })
    .populate('course', 'title price thumbnail averageRating')
    .sort({ addedAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Wishlist.countDocuments({ user: userId });

  return {
    wishlistItems,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Add to wishlist
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Wishlist item
 */
const addToWishlist = async (userId, courseId) => {
  const wishlist = new Wishlist({ user: userId, course: courseId });
  await wishlist.save();
  return wishlist.populate('course');
};

/**
 * Remove from wishlist
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<void>}
 */
const removeFromWishlist = async (userId, courseId) => {
  await Wishlist.deleteOne({ user: userId, course: courseId });
};

/**
 * Check if course in wishlist
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<boolean>} True if in wishlist
 */
const isInWishlist = async (userId, courseId) => {
  const item = await Wishlist.findOne({ user: userId, course: courseId });
  return !!item;
};

module.exports = {
  getUserWishlist,
  addToWishlist,
  removeFromWishlist,
  isInWishlist
};