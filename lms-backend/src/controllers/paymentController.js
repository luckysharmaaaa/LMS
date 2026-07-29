/**
 * Payment Controller
 * Handles payment endpoints
 * @module controllers/paymentController
 */

const paymentService = require('../services/paymentService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Create payment intent
 * POST /api/payments/intent
 */
const createPaymentIntent = asyncHandler(async (req, res) => {
  const { courseId, couponCode, paymentMethod = 'card' } = req.validatedData;

  // TODO: Calculate actual amount based on course price and coupon
  const amount = 99.99;
  const finalAmount = amount;

  const payment = await paymentService.createPaymentIntent(
    req.user.userId,
    courseId,
    {
      amount,
      finalAmount,
      couponCode,
      paymentMethod
    }
  );

  new SuccessResponse(
    {
      paymentId: payment._id,
      amount: payment.finalAmount,
      currency: payment.currency
    },
    'Payment intent created successfully',
    201
  ).send(res);
});

/**
 * Confirm payment
 * POST /api/payments/confirm
 */
const confirmPayment = asyncHandler(async (req, res) => {
  const { paymentId, status } = req.body;

  const payment = await paymentService.updatePaymentStatus(
    paymentId,
    status,
    {
      stripeTransactionId: req.body.transactionId
    }
  );

  logger.info(`Payment ${paymentId} confirmed with status ${status}`);

  new SuccessResponse(
    { payment },
    'Payment confirmed successfully',
    200
  ).send(res);
});

/**
 * Get payment receipt
 * GET /api/payments/:paymentId/receipt
 */
const getPaymentReceipt = asyncHandler(async (req, res) => {
  const { paymentId } = req.params;

  const payment = await paymentService.getPaymentReceipt(paymentId);

  if (payment.user.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse('Access denied', 403);
  }

  new SuccessResponse(
    { payment },
    'Payment receipt retrieved successfully',
    200
  ).send(res);
});

/**
 * Refund payment (Admin only)
 * POST /api/payments/:paymentId/refund
 */
const refundPayment = asyncHandler(async (req, res) => {
  const { paymentId } = req.params;
  const { reason } = req.validatedData;

  const payment = await paymentService.refundPayment(paymentId, reason);

  logger.info(`Payment ${paymentId} refunded`);

  new SuccessResponse(
    { payment },
    'Payment refunded successfully',
    200
  ).send(res);
});

module.exports = {
  createPaymentIntent,
  confirmPayment,
  getPaymentReceipt,
  refundPayment
};