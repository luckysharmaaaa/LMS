/**
 * Analytics Model
 * Tracks course and user analytics
 * @module models/Analytics
 */

const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    // Type of analytics
    analyticsType: {
      type: String,
      enum: ['course', 'user', 'instructor', 'platform'],
      required: true,
      index: true
    },

    // References
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      default: null,
      index: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true
    },

    // Metrics
    metrics: {
      // Course metrics
      viewCount: { type: Number, default: 0 },
      enrollmentCount: { type: Number, default: 0 },
      completionCount: { type: Number, default: 0 },
      averageRating: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 },

      // User metrics
      totalTimeSpent: { type: Number, default: 0 }, // in minutes
      lessonsCompleted: { type: Number, default: 0 },
      quizzesTaken: { type: Number, default: 0 },
      averageScore: { type: Number, default: 0 },
      lastActivityAt: { type: Date, default: null },

      // Instructor metrics
      coursesCreated: { type: Number, default: 0 },
      totalStudents: { type: Number, default: 0 },
      averageCourseRating: { type: Number, default: 0 },
      totalStudentHours: { type: Number, default: 0 },
      coursesPublished: { type: Number, default: 0 },

      // Platform metrics
      totalUsers: { type: Number, default: 0 },
      totalCourses: { type: Number, default: 0 },
      totalEnrollments: { type: Number, default: 0 },
      activeUsers: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 }
    },

    // Time period
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'yearly'],
      default: 'daily',
      index: true
    },
    date: {
      type: Date,
      required: true,
      index: true
    },

    // Data points for trend analysis
    dataPoints: [
      {
        timestamp: Date,
        value: Number
      }
    ],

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
    timestamps: true
  }
);

// Indexes for efficient querying
analyticsSchema.index({ analyticsType: 1, course: 1, date: -1 });
analyticsSchema.index({ analyticsType: 1, instructor: 1, date: -1 });
analyticsSchema.index({ analyticsType: 1, user: 1, date: -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);