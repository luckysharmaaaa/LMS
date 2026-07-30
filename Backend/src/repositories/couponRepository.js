/**
 * Coupon Repository
 * Data access layer for coupons
 * @module repositories/couponRepository
 */

const Coupon = require('../models/Coupon');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Find coupon by code
 * @param {string} code - Coupon code
 * @returns {Promise<object>} Coupon object
 */
const findByCode = async (code) => {
  return Coupon.findOne({
    code: code.toUpperCase(),
    deletedAt: null
  });
};

/**
 * Find coupon by ID
 * @param {string} couponId - Coupon ID
 * @returns {Promise<object>} Coupon object
 */
const findById = async (couponId) => {
  const coupon = await Coupon.findOne({
    _id: couponId,
    deletedAt: null
  });

  if (!coupon) {
    throw new ErrorResponse('Coupon not found', 404);
  }

  return coupon;
};

/**
 * Get all active coupons (admin)
 * @param {object} options - Query options
 * @returns {Promise<object>} Coupons and pagination
 */
const getAllCoupons = async (options = {}) => {
  const {
    page = 1,
    limit = 10,
    isActive = null
  } = options;

  const skip = (page - 1) * limit;
  const query = { deletedAt: null };

  if (isActive !== null) {
    query.isActive = isActive;
  }

  const coupons = await Coupon.find(query)
    .populate('createdBy', 'firstName lastName email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Coupon.countDocuments(query);

  return {
    coupons,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Create coupon
 * @param {object} couponData - Coupon data
 * @returns {Promise<object>} Created coupon
 */
const createCoupon = async (couponData) => {
  const existing = await Coupon.findOne({
    code: couponData.code.toUpperCase()
  });

  if (existing) {
    throw new ErrorResponse('Coupon code already exists', 409);
  }

  const coupon = new Coupon({
    ...couponData,
    code: couponData.code.toUpperCase()
  });

  await coupon.save();
  return coupon.populate('createdBy', 'firstName lastName');
};

/**
 * Update coupon
 * @param {string} couponId - Coupon ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated coupon
 */
const updateCoupon = async (couponId, updateData) => {
  const coupon = await findById(couponId);
  Object.assign(coupon, updateData);
  await coupon.save();
  return coupon;
};

/**
 * Record coupon usage
 * @param {string} couponId - Coupon ID
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Updated coupon
 */
const recordUsage = async (couponId, userId, courseId) => {
  return Coupon.findByIdAndUpdate(
    couponId,
    {
      $inc: { usageCount: 1 },
      $push: {
        usedBy: {
          userId,
          usedAt: new Date(),
          courseId
        }
      }
    },
    { new: true }
  );
};

/**
 * Delete coupon (soft delete)
 * @param {string} couponId - Coupon ID
 * @returns {Promise<object>} Deleted coupon
 */
const deleteCoupon = async (couponId) => {
  const coupon = await findById(couponId);
  coupon.deletedAt = new Date();
  await coupon.save();
  return coupon;
};

module.exports = {
  findByCode,
  findById,
  getAllCoupons,
  createCoupon,
  updateCoupon,
  recordUsage,
  deleteCoupon
};