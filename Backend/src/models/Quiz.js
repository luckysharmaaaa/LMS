/**
 * Quiz Model
 * Represents quizzes within lessons
 * @module models/Quiz
 */

const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema(
  {
    _id: mongoose.Schema.Types.ObjectId,
    questionType: {
      type: String,
      enum: ['mcq', 'multiple_correct', 'short_answer', 'essay'],
      required: true
    },
    questionText: {
      type: String,
      required: true,
      minlength: 10
    },
    description: {
      type: String,
      default: null
    },
    imageUrl: {
      type: String,
      default: null
    },
    options: [
      {
        _id: mongoose.Schema.Types.ObjectId,
        text: String,
        isCorrect: Boolean,
        explanation: String
      }
    ],
    correctAnswer: {
      type: String,
      default: null
    },
    marks: {
      type: Number,
      default: 1,
      min: 0
    },
    displayOrder: {
      type: Number,
      required: true
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const quizSchema = new mongoose.Schema(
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

    // References
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      required: true,
      index: true
    },
    module: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: true,
      index: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },

    // Questions
    questions: [quizQuestionSchema],

    // Settings
    timeLimit: {
      type: Number,
      default: null, // in minutes
      min: 0
    },
    passingScore: {
      type: Number,
      default: 60,
      min: 0,
      max: 100
    },
    totalMarks: {
      type: Number,
      default: 0
    },
    shuffleQuestions: {
      type: Boolean,
      default: false
    },
    shuffleOptions: {
      type: Boolean,
      default: false
    },
    allowRetake: {
      type: Boolean,
      default: true
    },
    maxAttempts: {
      type: Number,
      default: null, // null = unlimited
      min: 1
    },
    showCorrectAnswers: {
      type: Boolean,
      default: true
    },
    showScore: {
      type: Boolean,
      default: true
    },
    randomizeQuestions: {
      type: Boolean,
      default: false
    },
    questionCount: {
      type: Number,
      default: null // null = all questions
    },

    // Status
    isPublished: {
      type: Boolean,
      default: false
    },

    // Statistics
    totalSubmissions: {
      type: Number,
      default: 0
    },
    averageScore: {
      type: Number,
      default: 0
    },
    passCount: {
      type: Number,
      default: 0
    },
    failCount: {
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
quizSchema.index({ lesson: 1, isPublished: 1 });
quizSchema.index({ course: 1, isPublished: 1 });

// Pre-save middleware
quizSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  
  // Calculate total marks
  if (this.questions && this.questions.length > 0) {
    this.totalMarks = this.questions.reduce((sum, q) => sum + (q.marks || 1), 0);
  }

  next();
});

module.exports = mongoose.model('Quiz', quizSchema);