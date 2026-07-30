/**
 * Payment Routes
 * Defines all payment endpoints
 * @module routes/paymentRoutes
 */

const express = require('express');
const paymentController = require('../controllers/paymentController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createPaymentIntentSchema,
  refundPaymentSchema
} = require('../validators/paymentValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Protected routes
router.post(
  '/intent',
  authenticate,
  validate(createPaymentIntentSchema),
  paymentController.createPaymentIntent
);

router.post(
  '/confirm',
  authenticate,
  paymentController.confirmPayment
);

router.get(
  '/:paymentId/receipt',
  authenticate,
  paymentController.getPaymentReceipt
);

// Admin routes
router.post(
  '/:paymentId/refund',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(refundPaymentSchema),
  paymentController.refundPayment
);

module.exports = router;