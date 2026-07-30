/**
 * Assignment Submission Model
 * Represents user assignment submissions
 * @module models/AssignmentSubmission
 */

const mongoose = require('mongoose');

const assignmentSubmissionSchema = new mongoose.Schema(
  {
    // References
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    assignment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assignment',
      required: true,
      index: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },

    // Submission Details
    textSubmission: {
      type: String,
      default: null
    },
    files: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
        fileType: String,
        fileSize: Number,
        uploadedAt: { type: Date, default: Date.now }
      }
    ],

    // Status
    status: {
      type: String,
      enum: ['not_submitted', 'submitted', 'graded'],
      default: 'not_submitted',
      index: true
    },
    isLate: {
      type: Boolean,
      default: false
    },

    // Submission Dates
    submittedAt: {
      type: Date,
      default: null
    },
    dueDate: Date,

    // Grading
    totalMarks: Number,
    earnedMarks: {
      type: Number,
      default: null
    },
    percentage: {
      type: Number,
      default: null
    },
    feedback: {
      type: String,
      default: null
    },
    gradedAt: {
      type: Date,
      default: null
    },
    gradedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },

    // Comments
    comments: [
      {
        commentBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        },
        text: {
          type: String,
          required: true
        },
        createdAt: {
          type: Date,
          default: Date.now
        }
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
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Compound indexes
assignmentSubmissionSchema.index({ user: 1, assignment: 1 }, { unique: true });
assignmentSubmissionSchema.index({ course: 1, status: 1 });

// Pre-save middleware
assignmentSubmissionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();

  // Calculate percentage
  if (this.earnedMarks !== null && this.totalMarks > 0) {
    this.percentage = Math.round((this.earnedMarks / this.totalMarks) * 100);
  }

  next();
});

module.exports = mongoose.model('AssignmentSubmission', assignmentSubmissionSchema);