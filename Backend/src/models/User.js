/**
 * User Model
 * Represents a user in the LMS system
 * @module models/User
 */

const mongoose = require('mongoose');
const { ROLES } = require('../constants/roleConstants');
const { USER_STATUS } = require('../constants/statusConstants');

const userSchema = new mongoose.Schema(
  {
    // Basic Information
    firstName: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
      sparse: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
      type: String,
      required: true,
      select: false,
      minlength: 8
    },

    // Profile
    profileImage: {
      type: String,
      default: null
    },
    bio: {
      type: String,
      default: null,
      maxlength: 500
    },
    phone: {
      type: String,
      default: null,
      match: /^[0-9+\-\s()]*$/
    },
    country: {
      type: String,
      default: null
    },
    city: {
      type: String,
      default: null
    },

    // Social Links
    socialLinks: {
      linkedIn: { type: String, default: null },
      twitter: { type: String, default: null },
      github: { type: String, default: null },
      website: { type: String, default: null }
    },

    // Role and Status
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.LEARNER,
      index: true
    },
    status: {
      type: String,
      enum: Object.values(USER_STATUS),
      default: USER_STATUS.PENDING_VERIFICATION
    },

    // Email Verification
    emailVerified: {
      type: Boolean,
      default: false
    },
    emailVerificationToken: {
      type: String,
      select: false,
      default: null
    },
    emailVerificationTokenExpires: {
      type: Date,
      select: false,
      default: null
    },

    // Password Reset
    passwordResetToken: {
      type: String,
      select: false,
      default: null
    },
    passwordResetTokenExpires: {
      type: Date,
      select: false,
      default: null
    },

    // Authentication
    lastLogin: {
      type: Date,
      default: null
    },
    lastPasswordChange: {
      type: Date,
      default: null
    },

    // Preferences
    preferences: {
      theme: {
        type: String,
        enum: ['light', 'dark'],
        default: 'dark'
      },
      language: {
        type: String,
        default: 'en'
      },
      emailNotifications: {
        type: Boolean,
        default: true
      },
      pushNotifications: {
        type: Boolean,
        default: true
      },
      courseUpdates: {
        type: Boolean,
        default: true
      }
    },

    // Activity Tracking
    totalCoursesEnrolled: {
      type: Number,
      default: 0
    },
    totalCoursesCompleted: {
      type: Number,
      default: 0
    },
    totalCoursesTaught: {
      type: Number,
      default: 0
    },

    // Account Status
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    isBanned: {
      type: Boolean,
      default: false
    },
    banReason: {
      type: String,
      default: null
    },

    // Metadata
    ipAddress: {
      type: String,
      default: null
    },
    userAgent: {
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
userSchema.index({ email: 1, deletedAt: 1 });
userSchema.index({ role: 1, isActive: 1 });
userSchema.index({ createdAt: -1 });

// Virtual fullname
userSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// Pre-save middleware to update updatedAt
userSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Method to hide sensitive fields
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.passwordResetToken;
  delete user.passwordResetTokenExpires;
  delete user.emailVerificationToken;
  delete user.emailVerificationTokenExpires;
  return user;
};

// Prevent password from being returned in queries
userSchema.methods.withPassword = function () {
  return this.select('+password');
};

module.exports = mongoose.model('User', userSchema);