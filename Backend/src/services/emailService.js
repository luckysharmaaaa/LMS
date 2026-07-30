/**
 * Email Service
 * Business logic for email notifications
 * @module services/emailService
 */

const nodemailer = require('nodemailer');
const env = require('../config/environment');
const logger = require('../config/logger');
const EmailTemplate = require('../models/EmailTemplate');

// Configure transporter
const transporter = nodemailer.createTransport({
  host: env.EMAIL_HOST,
  port: env.EMAIL_PORT,
  secure: false,
  auth: {
    user: env.EMAIL_USER,
    pass: env.EMAIL_PASSWORD
  }
});

/**
 * Send email
 * @param {object} mailOptions - Mail options
 * @returns {Promise<object>} Send result
 */
const sendEmail = async (mailOptions) => {
  try {
    const result = await transporter.sendMail({
      from: env.EMAIL_FROM,
      ...mailOptions
    });

    logger.info(`Email sent to ${mailOptions.to}`);

    return result;
  } catch (error) {
    logger.error('Error sending email:', error);
    throw error;
  }
};

/**
 * Send templated email
 * @param {string} templateName - Template name
 * @param {string} to - Recipient email
 * @param {object} variables - Template variables
 * @returns {Promise<object>} Send result
 */
const sendTemplatedEmail = async (templateName, to, variables = {}) => {
  try {
    const template = await EmailTemplate.findOne({ name: templateName });

    if (!template) {
      throw new Error(`Email template '${templateName}' not found`);
    }

    if (!template.isActive) {
      logger.warn(`Email template '${templateName}' is inactive`);
      return { status: 'inactive' };
    }

    // Replace variables in template
    let subject = template.subject;
    let htmlContent = template.htmlContent;

    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      subject = subject.replace(regex, value);
      htmlContent = htmlContent.replace(regex, value);
    });

    return sendEmail({
      to,
      subject,
      html: htmlContent
    });
  } catch (error) {
    logger.error('Error sending templated email:', error);
    throw error;
  }
};

/**
 * Send welcome email
 * @param {string} to - Recipient email
 * @param {object} user - User data
 * @returns {Promise<object>} Send result
 */
const sendWelcomeEmail = async (to, user) => {
  return sendTemplatedEmail('welcome', to, {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email
  });
};

/**
 * Send course enrollment email
 * @param {string} to - Recipient email
 * @param {object} data - Enrollment data
 * @returns {Promise<object>} Send result
 */
const sendCourseEnrollmentEmail = async (to, data) => {
  return sendTemplatedEmail('course_enrolled', to, {
    courseTitle: data.courseTitle,
    instructorName: data.instructorName,
    courseUrl: data.courseUrl
  });
};

/**
 * Send course completion email
 * @param {string} to - Recipient email
 * @param {object} data - Completion data
 * @returns {Promise<object>} Send result
 */
const sendCourseCompletionEmail = async (to, data) => {
  return sendTemplatedEmail('course_completed', to, {
    courseTitle: data.courseTitle,
    certificateUrl: data.certificateUrl,
    completionDate: data.completionDate
  });
};

/**
 * Send certificate email
 * @param {string} to - Recipient email
 * @param {object} data - Certificate data
 * @returns {Promise<object>} Send result
 */
const sendCertificateEmail = async (to, data) => {
  return sendTemplatedEmail('certificate_issued', to, {
    courseTitle: data.courseTitle,
    certificateNumber: data.certificateNumber,
    certificateUrl: data.certificateUrl,
    scorePercentage: data.scorePercentage
  });
};

/**
 * Send password reset email
 * @param {string} to - Recipient email
 * @param {string} resetLink - Reset link
 * @returns {Promise<object>} Send result
 */
const sendPasswordResetEmail = async (to, resetLink) => {
  return sendTemplatedEmail('password_reset', to, {
    resetLink
  });
};

module.exports = {
  sendEmail,
  sendTemplatedEmail,
  sendWelcomeEmail,
  sendCourseEnrollmentEmail,
  sendCourseCompletionEmail,
  sendCertificateEmail,
  sendPasswordResetEmail
};