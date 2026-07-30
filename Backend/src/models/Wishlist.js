/**
 * Wishlist Model
 * User's wishlist for courses
 * @module models/Wishlist
 */

const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema(
  {
    // Reference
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

    // Timestamps
    addedAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    }
  },
  {
    timestamps: true
  }
);

// Compound unique index
wishlistSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Wishlist', wishlistSchema);