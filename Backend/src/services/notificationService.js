/**
 * Notification Service
 * Business logic for notifications
 * @module services/notificationService
 */

const Notification = require('../models/Notification');
const NotificationPreference = require('../models/NotificationPreference');
const emailService = require('./emailService');
const logger = require('../config/logger');

/**
 * Create and send notification
 * @param {object} notificationData - Notification data
 * @returns {Promise<object>} Created notification
 */
const createNotification = async (notificationData) => {
  try {
    const {
      userId,
      actorId = null,
      type,
      title,
      message,
      description = null,
      actionUrl = null,
      actionLabel = null,
      courseId = null,
      quizId = null,
      assignmentId = null,
      paymentId = null,
      priority = 'normal',
      metadata = {}
    } = notificationData;

    // Get user's notification preferences
    let preferences = await NotificationPreference.findOne({ user: userId });

    if (!preferences) {
      // Create default preferences
      preferences = new NotificationPreference({ user: userId });
      await preferences.save();
    }

    // Create notification
    const notification = new Notification({
      user: userId,
      actor: actorId,
      type,
      title,
      message,
      description,
      actionUrl,
      actionLabel,
      courseId,
      quizId,
      assignmentId,
      paymentId,
      priority,
      metadata,
      deliveryChannels: {
        inApp: preferences.inAppNotifications.enabled,
        email: preferences.emailNotifications.enabled,
        push: preferences.pushNotifications.enabled
      }
    });

    await notification.save();

    // Send via email if enabled
    if (preferences.emailNotifications.enabled) {
      sendEmailNotification(userId, notification, preferences);
    }

    // TODO: Send via push if enabled
    // if (preferences.pushNotifications.enabled) {
    //   sendPushNotification(userId, notification, preferences);
    // }

    logger.info(`Notification created for user ${userId}: ${type}`);

    return notification;
  } catch (error) {
    logger.error('Error creating notification:', error);
    throw error;
  }
};

/**
 * Send email notification
 * @param {string} userId - User ID
 * @param {object} notification - Notification object
 * @param {object} preferences - User preferences
 * @returns {Promise<void>}
 */
const sendEmailNotification = async (userId, notification, preferences) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(userId);

    if (!user) {
      logger.warn(`User not found for email notification: ${userId}`);
      return;
    }

    // Check type-specific preference
    const typeKey = notification.type
      .split('_')
      .map((word, i) => (i === 0 ? word : word[0].toUpperCase() + word.slice(1)))
      .join('');

    const typeKey2 = typeKey[0].toLowerCase() + typeKey.slice(1);

    if (!preferences.emailNotifications.types[typeKey2]) {
      logger.debug(`Email disabled for type ${notification.type}`);
      return;
    }

    // Send email
    await emailService.sendTemplatedEmail(
      'notification_email',
      user.email,
      {
        firstName: user.firstName,
        title: notification.title,
        message: notification.message,
        actionUrl: notification.actionUrl,
        actionLabel: notification.actionLabel
      }
    );

    // Mark as delivered
    await Notification.updateOne(
      { _id: notification._id },
      {
        emailDelivered: true,
        emailDeliveredAt: new Date()
      }
    );
  } catch (error) {
    logger.error('Error sending email notification:', error);
  }
};

/**
 * Mark notification as read
 * @param {string} notificationId - Notification ID
 * @returns {Promise<object>} Updated notification
 */
const markAsRead = async (notificationId) => {
  return Notification.findByIdAndUpdate(
    notificationId,
    {
      isRead: true,
      readAt: new Date()
    },
    { new: true }
  );
};

/**
 * Mark all notifications as read for user
 * @param {string} userId - User ID
 * @returns {Promise<object>} Update result
 */
const markAllAsRead = async (userId) => {
  return Notification.updateMany(
    { user: userId, isRead: false },
    {
      isRead: true,
      readAt: new Date()
    }
  );
};

/**
 * Get user notifications
 * @param {string} userId - User ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Notifications and pagination
 */
const getUserNotifications = async (userId, options = {}) => {
  const {
    page = 1,
    limit = 20,
    unreadOnly = false,
    type = null
  } = options;

  const skip = (page - 1) * limit;
  const query = { user: userId };

  if (unreadOnly) {
    query.isRead = false;
  }

  if (type) {
    query.type = type;
  }

  const notifications = await Notification.find(query)
    .populate('actor', 'firstName lastName profileImage')
    .populate('courseId', 'title')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Notification.countDocuments(query);
  const unreadCount = await Notification.countDocuments({
    user: userId,
    isRead: false
  });

  return {
    notifications,
    unreadCount,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Get notification preferences
 * @param {string} userId - User ID
 * @returns {Promise<object>} User preferences
 */
const getPreferences = async (userId) => {
  let preferences = await NotificationPreference.findOne({ user: userId });

  if (!preferences) {
    preferences = new NotificationPreference({ user: userId });
    await preferences.save();
  }

  return preferences;
};

/**
 * Update notification preferences
 * @param {string} userId - User ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated preferences
 */
const updatePreferences = async (userId, updateData) => {
  let preferences = await NotificationPreference.findOne({ user: userId });

  if (!preferences) {
    preferences = new NotificationPreference({ user: userId });
  }

  Object.assign(preferences, updateData);
  await preferences.save();

  logger.info(`Notification preferences updated for user: ${userId}`);

  return preferences;
};

/**
 * Delete old notifications (Job)
 * Deletes notifications older than 30 days
 * @returns {Promise<object>} Delete result
 */
const deleteOldNotifications = async () => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const result = await Notification.deleteMany({
      createdAt: { $lt: thirtyDaysAgo },
      isRead: true
    });

    logger.info(`Deleted ${result.deletedCount} old notifications`);

    return result;
  } catch (error) {
    logger.error('Error deleting old notifications:', error);
  }
};

module.exports = {
  createNotification,
  sendEmailNotification,
  markAsRead,
  markAllAsRead,
  getUserNotifications,
  getPreferences,
  updatePreferences,
  deleteOldNotifications
};