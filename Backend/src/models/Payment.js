/**
 * Payment Model
 * Tracks course payments and transactions
 * @module models/Payment
 */

const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    // References
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },
    enrollment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Enrollment',
      required: true
    },

    // Payment details
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD',
      enum: ['USD', 'EUR', 'GBP', 'INR']
    },
    discount: {
      type: Number,
      default: 0,
      min: 0
    },
    finalAmount: {
      type: Number,
      required: true
    },

    // Payment method
    paymentMethod: {
      type: String,
      enum: ['stripe', 'paypal', 'card', 'wallet'],
      required: true
    },

    // Stripe details
    stripePaymentIntentId: {
      type: String,
      default: null,
      unique: true,
      sparse: true,
      index: true
    },
    stripeTransactionId: {
      type: String,
      default: null
    },
    stripeChargeId: {
      type: String,
      default: null
    },

    // Payment status
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
      default: 'pending',
      index: true
    },

    // Refund information
    refundReason: {
      type: String,
      default: null
    },
    refundedAt: {
      type: Date,
      default: null
    },
    refundAmount: {
      type: Number,
      default: 0
    },

    // Coupon/Discount
    couponCode: {
      type: String,
      default: null
    },

    // Tax information
    taxAmount: {
      type: Number,
      default: 0
    },
    taxPercentage: {
      type: Number,
      default: 0
    },

    // Error handling
    errorMessage: {
      type: String,
      default: null
    },
    retryCount: {
      type: Number,
      default: 0
    },

    // Metadata
    receiptNumber: {
      type: String,
      unique: true,
      sparse: true,
      index: true
    },
    invoiceUrl: {
      type: String,
      default: null
    },

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    },
    processedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Indexes
paymentSchema.index({ user: 1, course: 1 });
paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ stripePaymentIntentId: 1 });

module.exports = mongoose.model('Payment', paymentSchema);