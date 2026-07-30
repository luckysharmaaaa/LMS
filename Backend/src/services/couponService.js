/**
 * Coupon Service
 * Business logic for coupon operations
 * @module services/couponService
 */

const couponRepository = require('../repositories/couponRepository');
const courseRepository = require('../repositories/courseRepository');
const userRepository = require('../repositories/userRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Validate and apply coupon
 * @param {string} couponCode - Coupon code
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @param {number} coursePrice - Original course price
 * @returns {Promise<object>} Discount info
 */
const validateAndApplyCoupon = async (couponCode, userId, courseId, coursePrice) => {
  try {
    // Find coupon
    const coupon = await couponRepository.findByCode(couponCode);

    if (!coupon) {
      throw new ErrorResponse('Invalid coupon code', 400);
    }

    // Check if coupon is valid
    const now = new Date();
    if (!coupon.isActive) {
      throw new ErrorResponse('Coupon is inactive', 400);
    }

    if (now < coupon.validFrom || now > coupon.validUntil) {
      throw new ErrorResponse('Coupon has expired', 400);
    }

    // Check usage limits
    if (coupon.maxUsage && coupon.usageCount >= coupon.maxUsage) {
      throw new ErrorResponse('Coupon usage limit reached', 400);
    }

    // Check per-user usage
    const userUsageCount = coupon.usedBy.filter(
      (usage) => usage.userId.toString() === userId
    ).length;

    if (userUsageCount >= coupon.maxUsagePerUser) {
      throw new ErrorResponse(
        'You have already used this coupon maximum times',
        400
      );
    }

    // Check minimum purchase amount
    if (coursePrice < coupon.minPurchaseAmount) {
      throw new ErrorResponse(
        `Minimum purchase amount of $${coupon.minPurchaseAmount} required`,
        400
      );
    }

    // Check applicability
    if (coupon.applicableTo === 'specific_courses') {
      if (!coupon.applicableCourses.includes(courseId)) {
        throw new ErrorResponse('Coupon not applicable to this course', 400);
      }
    } else if (coupon.applicableTo === 'specific_category') {
      const course = await courseRepository.findCourseById(courseId);
      if (!coupon.applicableCategories.includes(course.category.toString())) {
        throw new ErrorResponse('Coupon not applicable to this course category', 400);
      }
    }

    // Check new users only
    if (coupon.newUsersOnly) {
      const user = await userRepository.findUserById(userId);
      if (user.totalCoursesEnrolled > 0) {
        throw new ErrorResponse('Coupon is only for new users', 400);
      }
    }

    // Calculate discount
    let discountAmount = 0;
    if (coupon.discountType === 'percentage') {
      discountAmount = (coursePrice * coupon.discountValue) / 100;
      if (coupon.maxDiscountAmount) {
        discountAmount = Math.min(discountAmount, coupon.maxDiscountAmount);
      }
    } else {
      discountAmount = Math.min(coupon.discountValue, coursePrice);
    }

    const finalPrice = Math.max(0, coursePrice - discountAmount);

    logger.info(`Coupon ${couponCode} validated for user ${userId}`);

    return {
      couponCode,
      originalPrice: coursePrice,
      discountAmount: Math.round(discountAmount * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue
    };
  } catch (error) {
    logger.error('Error validating coupon:', error);
    throw error;
  }
};

/**
 * Create coupon (Admin only)
 * @param {string} adminId - Admin user ID
 * @param {object} couponData - Coupon data
 * @returns {Promise<object>} Created coupon
 */
const createCoupon = async (adminId, couponData) => {
  try {
    const coupon = await couponRepository.createCoupon({
      ...couponData,
      createdBy: adminId
    });

    logger.info(`Coupon created: ${coupon.code}`);

    return coupon;
  } catch (error) {
    logger.error('Error creating coupon:', error);
    throw error;
  }
};

/**
 * Get all coupons (Admin only)
 * @param {object} options - Query options
 * @returns {Promise<object>} Coupons and pagination
 */
const getAllCoupons = async (options) => {
  try {
    return await couponRepository.getAllCoupons(options);
  } catch (error) {
    logger.error('Error getting coupons:', error);
    throw error;
  }
};

/**
 * Update coupon (Admin only)
 * @param {string} couponId - Coupon ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated coupon
 */
const updateCoupon = async (couponId, updateData) => {
  try {
    const coupon = await couponRepository.updateCoupon(couponId, updateData);
    logger.info(`Coupon updated: ${coupon.code}`);
    return coupon;
  } catch (error) {
    logger.error('Error updating coupon:', error);
    throw error;
  }
};

/**
 * Delete coupon (Admin only)
 * @param {string} couponId - Coupon ID
 * @returns {Promise<void>}
 */
const deleteCoupon = async (couponId) => {
  try {
    const coupon = await couponRepository.deleteCoupon(couponId);
    logger.info(`Coupon deleted: ${coupon.code}`);
  } catch (error) {
    logger.error('Error deleting coupon:', error);
    throw error;
  }
};

module.exports = {
  validateAndApplyCoupon,
  createCoupon,
  getAllCoupons,
  updateCoupon,
  deleteCoupon
};