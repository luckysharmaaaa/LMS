/**
 * Notification Preference Model
 * User's notification preferences and settings
 * @module models/NotificationPreference
 */

const mongoose = require('mongoose');

const notificationPreferenceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true
    },

    // Email Notifications
    emailNotifications: {
      enabled: { type: Boolean, default: true },
      frequency: {
        type: String,
        enum: ['immediate', 'daily', 'weekly', 'never'],
        default: 'daily'
      },
      types: {
        courseEnrollment: { type: Boolean, default: true },
        courseCompletion: { type: Boolean, default: true },
        quizResults: { type: Boolean, default: true },
        assignmentGraded: { type: Boolean, default: true },
        assignmentDue: { type: Boolean, default: true },
        courseUpdates: { type: Boolean, default: true },
        newMessages: { type: Boolean, default: true },
        commentReplies: { type: Boolean, default: true },
        certificateIssued: { type: Boolean, default: true },
        paymentReceipts: { type: Boolean, default: true }
      }
    },

    // Push Notifications
    pushNotifications: {
      enabled: { type: Boolean, default: false },
      types: {
        courseEnrollment: { type: Boolean, default: false },
        courseCompletion: { type: Boolean, default: true },
        quizResults: { type: Boolean, default: true },
        assignmentGraded: { type: Boolean, default: true },
        assignmentDue: { type: Boolean, default: true },
        courseUpdates: { type: Boolean, default: false },
        newMessages: { type: Boolean, default: true },
        commentReplies: { type: Boolean, default: true }
      }
    },

    // In-App Notifications
    inAppNotifications: {
      enabled: { type: Boolean, default: true },
      types: {
        courseEnrollment: { type: Boolean, default: true },
        courseCompletion: { type: Boolean, default: true },
        quizResults: { type: Boolean, default: true },
        assignmentGraded: { type: Boolean, default: true },
        assignmentDue: { type: Boolean, default: true },
        courseUpdates: { type: Boolean, default: true },
        newMessages: { type: Boolean, default: true },
        commentReplies: { type: Boolean, default: true },
        certificateIssued: { type: Boolean, default: true }
      }
    },

    // SMS Notifications (Optional)
    smsNotifications: {
      enabled: { type: Boolean, default: false },
      phoneNumber: { type: String, default: null },
      verified: { type: Boolean, default: false }
    },

    // Do Not Disturb
    doNotDisturb: {
      enabled: { type: Boolean, default: false },
      startTime: { type: String, default: '22:00' }, // HH:mm format
      endTime: { type: String, default: '08:00' },
      timezone: { type: String, default: 'UTC' }
    },

    // Marketing Communications
    marketingEmails: {
      enabled: { type: Boolean, default: true },
      frequency: {
        type: String,
        enum: ['weekly', 'biweekly', 'monthly', 'never'],
        default: 'weekly'
      }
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

notificationPreferenceSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('NotificationPreference', notificationPreferenceSchema);