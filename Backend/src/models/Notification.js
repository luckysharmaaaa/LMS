/**
 * Notification Model
 * Represents system notifications for users
 * @module models/Notification
 */

const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    // References
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null // System notification if null
    },

    // Notification Details
    type: {
      type: String,
      enum: [
        'course_enrollment',
        'course_completion',
        'quiz_result',
        'assignment_graded',
        'assignment_due',
        'course_update',
        'new_message',
        'comment_reply',
        'certificate_issued',
        'payment_received',
        'course_cancelled',
        'system_message'
      ],
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    description: {
      type: String,
      default: null
    },

    // Action Link
    actionUrl: {
      type: String,
      default: null
    },
    actionLabel: {
      type: String,
      default: null
    },

    // Related Resources
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      default: null,
      index: true
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      default: null
    },
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assignment',
      default: null
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
      default: null
    },

    // Status
    isRead: {
      type: Boolean,
      default: false,
      index: true
    },
    readAt: {
      type: Date,
      default: null
    },

    // Delivery Channels
    deliveryChannels: {
      inApp: {
        type: Boolean,
        default: true
      },
      email: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: false
      }
    },

    // Delivery Status
    emailDelivered: {
      type: Boolean,
      default: false
    },
    emailDeliveredAt: {
      type: Date,
      default: null
    },
    pushDelivered: {
      type: Boolean,
      default: false
    },
    pushDeliveredAt: {
      type: Date,
      default: null
    },

    // Priority
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal'
    },

    // Metadata
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },

    // Expiry
    expiresAt: {
      type: Date,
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

// Indexes
notificationSchema.index({ user: 1, isRead: 1 });
notificationSchema.index({ user: 1, createdAt: -1 });
notificationSchema.index({ user: 1, type: 1 });
notificationSchema.index({ courseId: 1, type: 1 });

// TTL Index - Auto-delete old notifications after 30 days
notificationSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0, sparse: true }
);

// Pre-save middleware
notificationSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  
  // Set expiry to 30 days if not set
  if (!this.expiresAt) {
    this.expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }
  
  next();
});

module.exports = mongoose.model('Notification', notificationSchema);