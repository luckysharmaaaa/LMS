/**
 * User Repository
 * Data access layer for users
 * @module repositories/userRepository
 */

const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find user by ID
 * @param {string} userId - User ID
 * @returns {Promise<object>} User object
 */
const findUserById = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ErrorResponse(
      ERROR_MESSAGES.USER_NOT_FOUND,
      404
    );
  }

  return user;
};

/**
 * Find users with pagination
 * @param {object} options - Query options
 * @returns {Promise<object>} Users and pagination
 */
const findUsers = async (options = {}) => {
  const {
    page = 1,
    limit = 10,
    search = '',
    role = null,
    status = null,
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = options;

  const skip = (page - 1) * limit;
  const query = { deletedAt: null };

  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: 'i' } },
      { lastName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  if (role) {
    query.role = role;
  }

  if (status) {
    query.status = status;
  }

  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const users = await User.find(query)
    .select('-password')
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments(query);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Update user
 * @param {string} userId - User ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated user
 */
const updateUser = async (userId, updateData) => {
  const user = await findUserById(userId);
  Object.assign(user, updateData);
  await user.save();
  return user;
};

/**
 * Update user preferences
 * @param {string} userId - User ID
 * @param {object} preferences - Preferences data
 * @returns {Promise<object>} Updated user
 */
const updatePreferences = async (userId, preferences) => {
  const user = await findUserById(userId);
  user.preferences = { ...user.preferences, ...preferences };
  await user.save();
  return user;
};

/**
 * Delete user (soft delete)
 * @param {string} userId - User ID
 * @returns {Promise<object>} Deleted user
 */
const deleteUser = async (userId) => {
  const user = await findUserById(userId);
  user.deletedAt = new Date();
  await user.save();
  return user;
};

/**
 * Ban user
 * @param {string} userId - User ID
 * @param {string} reason - Ban reason
 * @returns {Promise<object>} Updated user
 */
const banUser = async (userId, reason) => {
  const user = await findUserById(userId);
  user.isBanned = true;
  user.banReason = reason;
  await user.save();
  return user;
};

/**
 * Unban user
 * @param {string} userId - User ID
 * @returns {Promise<object>} Updated user
 */
const unbanUser = async (userId) => {
  const user = await findUserById(userId);
  user.isBanned = false;
  user.banReason = null;
  await user.save();
  return user;
};

module.exports = {
  findUserById,
  findUsers,
  updateUser,
  updatePreferences,
  deleteUser,
  banUser,
  unbanUser
};