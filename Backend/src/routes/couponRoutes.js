/**
 * Coupon Routes
 * Defines all coupon endpoints
 * @module routes/couponRoutes
 */

const express = require('express');
const couponController = require('../controllers/couponController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createCouponSchema,
  updateCouponSchema,
  validateCouponSchema
} = require('../validators/couponValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Learner routes
router.post(
  '/validate',
  authenticate,
  validate(validateCouponSchema),
  couponController.validateCoupon
);

// Admin routes
router.post(
  '/',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(createCouponSchema),
  couponController.createCoupon
);

router.get(
  '/',
  authenticate,
  authorize(ROLES.ADMIN),
  couponController.getAllCoupons
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(updateCouponSchema),
  couponController.updateCoupon
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  couponController.deleteCoupon
);

module.exports = router;