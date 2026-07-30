/**
 * Course Model
 * Represents a course in the LMS system
 * @module models/Course
 */

const mongoose = require('mongoose');
const { COURSE_STATUS } = require('../constants/statusConstants');

const courseSchema = new mongoose.Schema(
  {
    // Basic Information
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
      minlength: 5,
      maxlength: 200
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true
    },
    subtitle: {
      type: String,
      default: null,
      maxlength: 500
    },
    description: {
      type: String,
      required: true,
      minlength: 20
    },
    thumbnail: {
      type: String,
      default: null
    },

    // Course Details
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true
    },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner'
    },
    language: {
      type: String,
      default: 'en'
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ],

    // Instructor
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    // Pricing
    price: {
      type: Number,
      default: 0,
      min: 0
    },
    discount: {
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      validUntil: {
        type: Date,
        default: null
      }
    },
    isPaid: {
      type: Boolean,
      default: false
    },

    // Duration and Content
    duration: {
      value: {
        type: Number,
        default: 0
      },
      unit: {
        type: String,
        enum: ['hours', 'weeks'],
        default: 'hours'
      }
    },
    moduleCount: {
      type: Number,
      default: 0
    },
    lessonCount: {
      type: Number,
      default: 0
    },

    // Status and Visibility
    status: {
      type: String,
      enum: Object.values(COURSE_STATUS),
      default: COURSE_STATUS.DRAFT,
      index: true
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true
    },
    publishDate: {
      type: Date,
      default: null
    },

    // SEO
    metaDescription: {
      type: String,
      default: null,
      maxlength: 160
    },
    metaKeywords: [String],

    // Enrollment and Statistics
    enrollmentCount: {
      type: Number,
      default: 0
    },
    completionCount: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    ratingCount: {
      type: Number,
      default: 0
    },

    // Modules
    modules: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Module'
      }
    ],

    // Course Settings
    certificateTemplate: {
      type: String,
      default: null
    },
    passingScore: {
      type: Number,
      default: 60,
      min: 0,
      max: 100
    },
    allowRetake: {
      type: Boolean,
      default: true
    },

    // Tracking
    viewCount: {
      type: Number,
      default: 0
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
    archivedAt: {
      type: Date,
      default: null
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

// Indexes
courseSchema.index({ instructor: 1, status: 1 });
courseSchema.index({ category: 1, isPublished: 1 });
courseSchema.index({ createdAt: -1 });
courseSchema.index({ title: 'text', description: 'text', tags: 'text' });

// Virtual discounted price
courseSchema.virtual('discountedPrice').get(function () {
  if (!this.discount || this.discount.percentage === 0) {
    return this.price;
  }

  const discountAmount = (this.price * this.discount.percentage) / 100;
  return Math.round((this.price - discountAmount) * 100) / 100;
});

// Pre-save middleware
courseSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Course', courseSchema);