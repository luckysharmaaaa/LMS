/**
 * Module Model
 * Represents course modules containing lessons
 * @module models/Module
 */

const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema(
  {
    // Basic Information
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 200
    },
    description: {
      type: String,
      default: null,
      maxlength: 1000
    },
    
    // Course Reference
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },

    // Order
    displayOrder: {
      type: Number,
      required: true,
      default: 0
    },

    // Lessons
    lessons: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson'
      }
    ],

    // Status
    isPublished: {
      type: Boolean,
      default: false
    },

    // Metadata
    duration: {
      type: Number,
      default: 0 // in minutes
    },
    lessonCount: {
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
moduleSchema.index({ course: 1, displayOrder: 1 });
moduleSchema.index({ isPublished: 1 });

// Pre-save middleware
moduleSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Module', moduleSchema);