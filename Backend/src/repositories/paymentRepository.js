/**
 * Payment Repository
 * Data access layer for payments
 * @module repositories/paymentRepository
 */

const Payment = require('../models/Payment');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Create payment
 * @param {object} paymentData - Payment data
 * @returns {Promise<object>} Created payment
 */
const createPayment = async (paymentData) => {
  const payment = new Payment(paymentData);
  await payment.save();
  return payment;
};

/**
 * Find payment by ID
 * @param {string} paymentId - Payment ID
 * @returns {Promise<object>} Payment object
 */
const findPaymentById = async (paymentId) => {
  const payment = await Payment.findById(paymentId)
    .populate('user', 'firstName lastName email')
    .populate('course', 'title price');

  if (!payment) {
    throw new ErrorResponse('Payment not found', 404);
  }

  return payment;
};

/**
 * Find payment by Stripe Intent ID
 * @param {string} intentId - Stripe Payment Intent ID
 * @returns {Promise<object>} Payment object
 */
const findByStripeIntentId = async (intentId) => {
  return Payment.findOne({ stripePaymentIntentId: intentId });
};

/**
 * Update payment
 * @param {string} paymentId - Payment ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated payment
 */
const updatePayment = async (paymentId, updateData) => {
  return Payment.findByIdAndUpdate(
    paymentId,
    updateData,
    { new: true, runValidators: true }
  ).populate('user course');
};

/**
 * Get user payments
 * @param {string} userId - User ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Payments and pagination
 */
const getUserPayments = async (userId, options = {}) => {
  const {
    page = 1,
    limit = 10,
    status = null
  } = options;

  const skip = (page - 1) * limit;
  const query = { user: userId };

  if (status) {
    query.status = status;
  }

  const payments = await Payment.find(query)
    .populate('course', 'title')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Payment.countDocuments(query);

  return {
    payments,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

module.exports = {
  createPayment,
  findPaymentById,
  findByStripeIntentId,
  updatePayment,
  getUserPayments
};