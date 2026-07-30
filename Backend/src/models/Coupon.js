/**
 * Coupon Model
 * Represents discount coupons/promo codes
 * @module models/Coupon
 */

const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema(
  {
    // Basic Information
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      minlength: 3,
      maxlength: 20,
      index: true
    },
    description: {
      type: String,
      default: null,
      maxlength: 500
    },

    // Discount Details
    discountType: {
      type: String,
      enum: ['percentage', 'fixed'],
      required: true
    },
    discountValue: {
      type: Number,
      required: true,
      min: 0
    },
    maxDiscountAmount: {
      type: Number,
      default: null, // For percentage discounts
      min: 0
    },

    // Usage Limits
    maxUsage: {
      type: Number,
      default: null, // null = unlimited
      min: 1
    },
    usageCount: {
      type: Number,
      default: 0
    },
    maxUsagePerUser: {
      type: Number,
      default: 1, // How many times one user can use
      min: 1
    },

    // Validity
    validFrom: {
      type: Date,
      required: true
    },
    validUntil: {
      type: Date,
      required: true
    },

    // Applicable To
    applicableTo: {
      type: String,
      enum: ['all_courses', 'specific_courses', 'specific_category'],
      default: 'all_courses'
    },
    applicableCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
      }
    ],
    applicableCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
      }
    ],

    // Restrictions
    minPurchaseAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    applicableRoles: [
      {
        type: String,
        enum: ['admin', 'instructor', 'learner'],
        default: 'learner'
      }
    ],
    newUsersOnly: {
      type: Boolean,
      default: false
    },

    // Status
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    isPublic: {
      type: Boolean,
      default: true // false = only sent via email
    },

    // Tracking
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    usedBy: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        usedAt: { type: Date, default: Date.now },
        courseId: mongoose.Schema.Types.ObjectId
      }
    ],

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
    deletedAt: {
      type: Date,
      default: null,
      index: true
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual: Check if coupon is valid
couponSchema.virtual('isValid').get(function () {
  const now = new Date();
  return (
    this.isActive &&
    now >= this.validFrom &&
    now <= this.validUntil &&
    (!this.maxUsage || this.usageCount < this.maxUsage)
  );
});

// Indexes
couponSchema.index({ code: 1, isActive: 1 });
couponSchema.index({ validFrom: 1, validUntil: 1 });
couponSchema.index({ createdBy: 1, createdAt: -1 });

// Pre-save middleware
couponSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Coupon', couponSchema);