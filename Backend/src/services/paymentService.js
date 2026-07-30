/**
 * Payment Service
 * Business logic for payments
 * @module services/paymentService
 */

const paymentRepository = require('../repositories/paymentRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Create payment intent
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @param {object} data - Payment data
 * @returns {Promise<object>} Payment record
 */
const createPaymentIntent = async (userId, courseId, data) => {
  try {
    const payment = await paymentRepository.createPayment({
      user: userId,
      course: courseId,
      amount: data.amount,
      finalAmount: data.finalAmount,
      couponCode: data.couponCode || null,
      paymentMethod: data.paymentMethod || 'card',
      status: 'pending'
    });

    logger.info(`Payment intent created: ${payment._id}`);

    return payment;
  } catch (error) {
    logger.error('Error creating payment intent:', error);
    throw error;
  }
};

/**
 * Update payment status
 * @param {string} paymentId - Payment ID
 * @param {string} status - New status
 * @param {object} metadata - Additional metadata
 * @returns {Promise<object>} Updated payment
 */
const updatePaymentStatus = async (paymentId, status, metadata = {}) => {
  try {
    const updateData = {
      status,
      ...metadata
    };

    if (status === 'completed') {
      updateData.processedAt = new Date();
    }

    const payment = await paymentRepository.updatePayment(paymentId, updateData);

    logger.info(`Payment ${paymentId} status updated to ${status}`);

    return payment;
  } catch (error) {
    logger.error('Error updating payment status:', error);
    throw error;
  }
};

/**
 * Refund payment
 * @param {string} paymentId - Payment ID
 * @param {string} reason - Refund reason
 * @returns {Promise<object>} Updated payment
 */
const refundPayment = async (paymentId, reason) => {
  try {
    const payment = await paymentRepository.findPaymentById(paymentId);

    if (payment.status !== 'completed') {
      throw new ErrorResponse(
        'Only completed payments can be refunded',
        400
      );
    }

    const updateData = {
      status: 'refunded',
      refundReason: reason,
      refundedAt: new Date(),
      refundAmount: payment.finalAmount
    };

    const refundedPayment = await paymentRepository.updatePayment(
      paymentId,
      updateData
    );

    logger.info(`Payment ${paymentId} refunded`);

    return refundedPayment;
  } catch (error) {
    logger.error('Error refunding payment:', error);
    throw error;
  }
};

/**
 * Get payment receipt
 * @param {string} paymentId - Payment ID
 * @returns {Promise<object>} Payment details
 */
const getPaymentReceipt = async (paymentId) => {
  try {
    return await paymentRepository.findPaymentById(paymentId);
  } catch (error) {
    logger.error('Error getting payment receipt:', error);
    throw error;
  }
};

module.exports = {
  createPaymentIntent,
  updatePaymentStatus,
  refundPayment,
  getPaymentReceipt
};