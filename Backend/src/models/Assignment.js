/**
 * Assignment Model
 * Represents assignments in lessons
 * @module models/Assignment
 */

const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema(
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
      required: true,
      minlength: 20
    },
    instructions: {
      type: String,
      default: null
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

    // Dates
    dueDate: {
      type: Date,
      required: true
    },
    allowLateSubmission: {
      type: Boolean,
      default: true
    },
    latePenalty: {
      type: Number,
      default: 0, // percentage
      min: 0,
      max: 100
    },

    // Grading
    totalMarks: {
      type: Number,
      default: 100,
      min: 0
    },
    passingMarks: {
      type: Number,
      default: 40,
      min: 0
    },

    // Files
    attachments: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
        fileType: String,
        fileSize: Number,
        uploadedAt: { type: Date, default: Date.now }
      }
    ],

    // Submission Settings
    allowFileUpload: {
      type: Boolean,
      default: true
    },
    allowedFileTypes: [String], // e.g., ['pdf', 'doc', 'docx']
    maxFileSize: {
      type: Number,
      default: 52428800 // 50MB in bytes
    },
    requireTextSubmission: {
      type: Boolean,
      default: false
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
    graded: {
      type: Number,
      default: 0
    },
    pending: {
      type: Number,
      default: 0
    },
    averageScore: {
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
assignmentSchema.index({ lesson: 1, isPublished: 1 });
assignmentSchema.index({ course: 1, dueDate: 1 });

// Pre-save middleware
assignmentSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Assignment', assignmentSchema);