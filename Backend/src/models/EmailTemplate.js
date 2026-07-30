/**
 * Email Template Model
 * Email templates for notifications
 * @module models/EmailTemplate
 */

const mongoose = require('mongoose');

const emailTemplateSchema = new mongoose.Schema(
  {
    // Template identification
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      enum: [
        'course_enrolled',
        'course_completed',
        'assignment_submitted',
        'quiz_result',
        'course_update',
        'password_reset',
        'welcome',
        'invoice',
        'refund',
        'certificate_issued'
      ],
      index: true
    },

    // Template details
    subject: {
      type: String,
      required: true
    },
    plainText: {
      type: String,
      required: true
    },
    htmlContent: {
      type: String,
      required: true
    },

    // Variables used in template
    variables: [String],

    // Category
    category: {
      type: String,
      enum: ['course', 'enrollment', 'payment', 'notification', 'system'],
      default: 'notification'
    },

    // Active status
    isActive: {
      type: Boolean,
      default: true
    },

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('EmailTemplate', emailTemplateSchema);