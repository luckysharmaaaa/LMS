/**
 * Quiz Submission Model
 * Represents user quiz submissions and attempts
 * @module models/QuizSubmission
 */

const mongoose = require('mongoose');

const quizSubmissionSchema = new mongoose.Schema(
  {
    // References
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
      index: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },

    // Attempt Information
    attemptNumber: {
      type: Number,
      required: true,
      min: 1
    },
    status: {
      type: String,
      enum: ['in_progress', 'submitted', 'evaluated'],
      default: 'in_progress',
      index: true
    },

    // Answers
    answers: [
      {
        questionId: mongoose.Schema.Types.ObjectId,
        selectedOptions: [String],
        shortAnswer: String,
        essayAnswer: String,
        isCorrect: Boolean,
        earnedMarks: Number
      }
    ],

    // Score
    totalMarks: {
      type: Number,
      default: 0
    },
    earnedMarks: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    isPassed: {
      type: Boolean,
      default: false
    },

    // Timing
    startedAt: {
      type: Date,
      required: true
    },
    submittedAt: {
      type: Date,
      default: null
    },
    timeTaken: {
      type: Number,
      default: 0 // in seconds
    },

    // Evaluation
    evaluatedAt: {
      type: Date,
      default: null
    },
    evaluatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    feedback: {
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
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Compound indexes
quizSubmissionSchema.index({ user: 1, quiz: 1 });
quizSubmissionSchema.index({ course: 1, user: 1 });

// Pre-save middleware
quizSubmissionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();

  // Calculate percentage
  if (this.totalMarks > 0) {
    this.percentage = Math.round((this.earnedMarks / this.totalMarks) * 100);
  }

  next();
});

module.exports = mongoose.model('QuizSubmission', quizSubmissionSchema);