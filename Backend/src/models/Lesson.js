/**
 * Lesson Model
 * Represents individual lessons within modules
 * @module models/Lesson
 */

const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema(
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
      maxlength: 2000
    },

    // References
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

    // Lesson Content
    lessonType: {
      type: String,
      enum: ['video', 'article', 'pdf', 'code', 'resource', 'external'],
      required: true
    },
    
    // Content based on type
    content: {
      // For video lessons
      videoUrl: { type: String, default: null },
      videoDuration: { type: Number, default: 0 }, // in seconds
      
      // For article/PDF lessons
      text: { type: String, default: null },
      
      // For external content
      externalUrl: { type: String, default: null },
      
      // For code examples
      codeLanguage: { type: String, default: null },
      codeSnippet: { type: String, default: null },
      
      // For resources
      resourceUrl: { type: String, default: null },
      resourceName: { type: String, default: null }
    },

    // Learning Objectives
    objectives: [
      {
        type: String,
        maxlength: 300
      }
    ],

    // Order
    displayOrder: {
      type: Number,
      required: true,
      default: 0
    },

    // Status
    isPublished: {
      type: Boolean,
      default: false
    },
    isFree: {
      type: Boolean,
      default: false
    },

    // Duration
    duration: {
      type: Number,
      default: 0 // in minutes
    },

    // Completion Requirements
    requiresCompletion: {
      type: Boolean,
      default: true
    },
    completionPercentage: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    // Attachments
    attachments: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
        fileType: { type: String },
        fileSize: { type: Number }
      }
    ],

    // Statistics
    viewCount: {
      type: Number,
      default: 0
    },
    completionCount: {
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
lessonSchema.index({ module: 1, displayOrder: 1 });
lessonSchema.index({ course: 1, isPublished: 1 });

// Pre-save middleware
lessonSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Lesson', lessonSchema);