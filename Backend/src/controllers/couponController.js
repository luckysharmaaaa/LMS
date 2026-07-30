/**
 * Coupon Controller
 * Handles coupon endpoints
 * @module controllers/couponController
 */

const couponService = require('../services/couponService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Validate coupon
 * POST /api/coupons/validate
 */
const validateCoupon = asyncHandler(async (req, res) => {
  const { couponCode, courseId } = req.validatedData;

  // Get course price
  const courseService = require('../services/courseService');
  const course = await courseService.getCourseById(courseId);

  const result = await couponService.validateAndApplyCoupon(
    couponCode,
    req.user.userId,
    courseId,
    course.price
  );

  new SuccessResponse(result, 'Coupon validated successfully', 200).send(res);
});

/**
 * Create coupon (Admin only)
 * POST /api/coupons
 */
const createCoupon = asyncHandler(async (req, res) => {
  const couponData = req.validatedData;

  const coupon = await couponService.createCoupon(
    req.user.userId,
    couponData
  );

  logger.info(`Coupon created: ${coupon.code}`);

  new SuccessResponse(coupon, 'Coupon created successfully', 201).send(res);
});

/**
 * Get all coupons (Admin only)
 * GET /api/coupons
 */
const getAllCoupons = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, isActive } = req.query;

  const result = await couponService.getAllCoupons({
    page: parseInt(page),
    limit: parseInt(limit),
    isActive: isActive ? isActive === 'true' : null
  });

  new SuccessResponse(result, 'Coupons retrieved successfully', 200).send(res);
});

/**
 * Update coupon (Admin only)
 * PUT /api/coupons/:id
 */
const updateCoupon = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const coupon = await couponService.updateCoupon(id, updateData);

  logger.info(`Coupon updated: ${coupon.code}`);

  new SuccessResponse(coupon, 'Coupon updated successfully', 200).send(res);
});

/**
 * Delete coupon (Admin only)
 * DELETE /api/coupons/:id
 */
const deleteCoupon = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await couponService.deleteCoupon(id);

  logger.info(`Coupon deleted: ${id}`);

  new SuccessResponse(null, 'Coupon deleted successfully', 200).send(res);
});

module.exports = {
  validateCoupon,
  createCoupon,
  getAllCoupons,
  updateCoupon,
  deleteCoupon
};