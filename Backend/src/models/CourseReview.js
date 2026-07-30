/**
 * Course Review Model
 * Represents user reviews and ratings for courses
 * @module models/CourseReview
 */

const mongoose = require('mongoose');

const courseReviewSchema = new mongoose.Schema(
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
      ref: 'Enrollment'
    },

    // Review Content
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 100
    },
    comment: {
      type: String,
      required: true,
      minlength: 20,
      maxlength: 2000
    },

    // Rating
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      enum: [1, 2, 3, 4, 5]
    },

    // Aspect Ratings
    contentQuality: {
      type: Number,
      min: 1,
      max: 5
    },
    instructorQuality: {
      type: Number,
      min: 1,
      max: 5
    },
    valueMoney: {
      type: Number,
      min: 1,
      max: 5
    },
    paceOfCourse: {
      type: Number,
      min: 1,
      max: 5
    },

    // Engagement
    helpful: {
      type: Number,
      default: 0
    },
    notHelpful: {
      type: Number,
      default: 0
    },

    // Status
    isApproved: {
      type: Boolean,
      default: true
    },
    isVerified: {
      type: Boolean,
      default: false // True if user completed the course
    },

    // Instructor Response
    instructorResponse: {
      text: { type: String, default: null },
      respondedAt: { type: Date, default: null }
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
    deletedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Compound indexes
courseReviewSchema.index({ user: 1, course: 1 }, { unique: true });
courseReviewSchema.index({ course: 1, isApproved: 1 });

// Pre-save middleware
courseReviewSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('CourseReview', courseReviewSchema);