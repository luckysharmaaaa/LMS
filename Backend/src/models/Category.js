/**
 * Category Model
 * Represents course categories in the LMS system
 * @module models/Category
 */

const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
      minlength: 3,
      maxlength: 100
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true
    },
    description: {
      type: String,
      default: null,
      maxlength: 500
    },
    icon: {
      type: String,
      default: null
    },
    color: {
      type: String,
      default: '#0ea5e9',
      match: /^#[0-9A-Fa-f]{6}$/
    },

    // Parent Category (for subcategories)
    parentCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
      index: true
    },

    // Metadata
    courseCount: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    displayOrder: {
      type: Number,
      default: 0
    },

    // SEO
    metaDescription: {
      type: String,
      default: null,
      maxlength: 160
    },
    metaKeywords: [String],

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
categorySchema.index({ name: 1, deletedAt: 1 });
categorySchema.index({ isActive: 1, displayOrder: 1 });

// Pre-save middleware
categorySchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Category', categorySchema);