/**
 * Certificate Repository
 * Data access layer for certificates
 * @module repositories/certificateRepository
 */

const Certificate = require('../models/Certificate');
const ErrorResponse = require('../utils/errorResponse');
const { ERROR_MESSAGES } = require('../constants/errorMessages');

/**
 * Find certificate by ID
 * @param {string} certificateId - Certificate ID
 * @returns {Promise<object>} Certificate object
 */
const findCertificateById = async (certificateId) => {
  const certificate = await Certificate.findById(certificateId)
    .populate('user', 'firstName lastName email')
    .populate('course', 'title');

  if (!certificate) {
    throw new ErrorResponse(
      ERROR_MESSAGES.RESOURCE_NOT_FOUND,
      404
    );
  }

  return certificate;
};

/**
 * Find user certificates
 * @param {string} userId - User ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Certificates and pagination
 */
const findUserCertificates = async (userId, options = {}) => {
  const {
    page = 1,
    limit = 10,
    isActive = true
  } = options;

  const skip = (page - 1) * limit;
  const query = { user: userId };

  if (isActive !== undefined) {
    query.isActive = isActive;
  }

  const certificates = await Certificate.find(query)
    .populate('course', 'title thumbnail')
    .sort({ issueDate: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Certificate.countDocuments(query);

  return {
    certificates,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

/**
 * Create certificate
 * @param {object} certificateData - Certificate data
 * @returns {Promise<object>} Created certificate
 */
const createCertificate = async (certificateData) => {
  const certificate = new Certificate(certificateData);
  await certificate.save();
  return certificate.populate('user course');
};

/**
 * Verify certificate by number
 * @param {string} certificateNumber - Certificate number
 * @returns {Promise<object>} Certificate object
 */
const verifyCertificateByNumber = async (certificateNumber) => {
  const certificate = await Certificate.findOne({ certificateNumber })
    .populate('user', 'firstName lastName')
    .populate('course', 'title');

  if (!certificate) {
    throw new ErrorResponse(
      'Certificate not found',
      404
    );
  }

  if (!certificate.isActive) {
    throw new ErrorResponse(
      'Certificate is revoked',
      403
    );
  }

  return certificate;
};

/**
 * Revoke certificate
 * @param {string} certificateId - Certificate ID
 * @param {string} reason - Revocation reason
 * @returns {Promise<object>} Updated certificate
 */
const revokeCertificate = async (certificateId, reason) => {
  const certificate = await findCertificateById(certificateId);
  certificate.isActive = false;
  certificate.revokedAt = new Date();
  certificate.revocationReason = reason;
  await certificate.save();
  return certificate;
};

module.exports = {
  findCertificateById,
  findUserCertificates,
  createCertificate,
  verifyCertificateByNumber,
  revokeCertificate
};