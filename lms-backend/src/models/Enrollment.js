/**
 * Enrollment Model
 * Represents user enrollment in courses
 * @module models/Enrollment
 */

const mongoose = require('mongoose');
const { ENROLLMENT_STATUS } = require('../constants/statusConstants');

const enrollmentSchema = new mongoose.Schema(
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

    // Status
    status: {
      type: String,
      enum: Object.values(ENROLLMENT_STATUS),
      default: ENROLLMENT_STATUS.ENROLLED,
      index: true
    },

    // Progress
    progress: {
      completedLessons: {
        type: Number,
        default: 0
      },
      totalLessons: {
        type: Number,
        default: 0
      },
      progressPercentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      lastAccessedAt: {
        type: Date,
        default: null
      },
      completedAt: {
        type: Date,
        default: null
      }
    },

    // Quiz Performance
    quizzes: [
      {
        quizId: mongoose.Schema.Types.ObjectId,
        attempts: { type: Number, default: 0 },
        bestScore: { type: Number, default: 0 },
        lastAttemptAt: Date,
        passed: { type: Boolean, default: false }
      }
    ],

    // Assignments
    assignments: [
      {
        assignmentId: mongoose.Schema.Types.ObjectId,
        submitted: { type: Boolean, default: false },
        submittedAt: Date,
        grade: Number,
        feedback: String
      }
    ],

    // Certificate
    certificate: {
      issued: { type: Boolean, default: false },
      issuedAt: { type: Date, default: null },
      certificateUrl: { type: String, default: null }
    },

    // Pricing
    price: {
      type: Number,
      default: 0
    },
    discount: {
      type: Number,
      default: 0
    },
    paidAt: {
      type: Date,
      default: null
    },

    // Timestamps
    enrolledAt: {
      type: Date,
      default: Date.now,
      index: true
    },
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

// Compound indexes
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });
enrollmentSchema.index({ course: 1, status: 1 });
enrollmentSchema.index({ user: 1, status: 1 });

// Pre-save middleware
enrollmentSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);