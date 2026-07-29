/**
 * Certificate Model
 * Represents course completion certificates
 * @module models/Certificate
 */

const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    // Reference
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

    // Certificate Details
    certificateNumber: {
      type: String,
      unique: true,
      required: true,
      index: true
    },
    certificateUrl: {
      type: String,
      required: true
    },

    // Completion Details
    completionDate: {
      type: Date,
      required: true
    },
    scorePercentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    issueDate: {
      type: Date,
      default: Date.now
    },
    expiryDate: {
      type: Date,
      default: null // null = no expiry
    },

    // Verification
    isVerified: {
      type: Boolean,
      default: true
    },
    verificationCode: {
      type: String,
      unique: true,
      sparse: true
    },

    // Status
    isActive: {
      type: Boolean,
      default: true
    },
    revokedAt: {
      type: Date,
      default: null
    },
    revocationReason: {
      type: String,
      default: null
    },

    // Metadata
    skills: [String], // Skills verified in this certificate
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true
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
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes
certificateSchema.index({ user: 1, course: 1 }, { unique: true });
certificateSchema.index({ user: 1, isActive: 1 });

// Pre-save middleware
certificateSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Certificate', certificateSchema);