/**
 * Discussion Model
 * Represents course discussions/comments
 * @module models/Discussion
 */

const mongoose = require('mongoose');

const discussionSchema = new mongoose.Schema(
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
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      default: null,
      index: true
    },
    parentDiscussion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Discussion',
      default: null,
      index: true
    },

    // Content
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 200
    },
    message: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 5000
    },

    // Type
    discussionType: {
      type: String,
      enum: ['question', 'comment', 'announcement'],
      default: 'question'
    },

    // Engagement
    replies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Discussion'
      }
    ],
    likes: {
      type: Number,
      default: 0
    },
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],

    // Status
    isAnswered: {
      type: Boolean,
      default: false
    },
    isResolved: {
      type: Boolean,
      default: false
    },
    pinnedAt: {
      type: Date,
      default: null
    },

    // Moderation
    isApproved: {
      type: Boolean,
      default: true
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

// Indexes
discussionSchema.index({ course: 1, isApproved: 1 });
discussionSchema.index({ lesson: 1, isApproved: 1 });
discussionSchema.index({ user: 1, createdAt: -1 });

// Pre-save middleware
discussionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Discussion', discussionSchema);