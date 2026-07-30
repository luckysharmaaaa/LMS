/**
 * Certificate Service
 * Business logic for certificate operations
 * @module services/certificateService
 */

const certificateRepository = require('../repositories/certificateRepository');
const logger = require('../config/logger');
const crypto = require('crypto');

/**
 * Generate unique certificate number
 * @returns {string} Certificate number
 */
const generateCertificateNumber = () => {
  return 'CERT-' + crypto.randomBytes(8).toString('hex').toUpperCase();
};

/**
 * Generate verification code
 * @returns {string} Verification code
 */
const generateVerificationCode = () => {
  return crypto.randomBytes(16).toString('hex');
};

/**
 * Issue certificate
 * @param {object} certificateData - Certificate data
 * @returns {Promise<object>} Created certificate
 */
const issueCertificate = async (certificateData) => {
  try {
    const data = {
      ...certificateData,
      certificateNumber: generateCertificateNumber(),
      verificationCode: generateVerificationCode()
    };

    return await certificateRepository.createCertificate(data);
  } catch (error) {
    logger.error('Error issuing certificate:', error);
    throw error;
  }
};

/**
 * Get user certificates
 * @param {string} userId - User ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Certificates and pagination
 */
const getUserCertificates = async (userId, options) => {
  try {
    return await certificateRepository.findUserCertificates(userId, options);
  } catch (error) {
    logger.error('Error getting certificates:', error);
    throw error;
  }
};

/**
 * Verify certificate
 * @param {string} certificateNumber - Certificate number
 * @returns {Promise<object>} Certificate details
 */
const verifyCertificate = async (certificateNumber) => {
  try {
    return await certificateRepository.verifyCertificateByNumber(certificateNumber);
  } catch (error) {
    logger.error('Error verifying certificate:', error);
    throw error;
  }
};

/**
 * Revoke certificate
 * @param {string} certificateId - Certificate ID
 * @param {string} reason - Revocation reason
 * @returns {Promise<object>} Updated certificate
 */
const revokeCertificate = async (certificateId, reason) => {
  try {
    return await certificateRepository.revokeCertificate(certificateId, reason);
  } catch (error) {
    logger.error('Error revoking certificate:', error);
    throw error;
  }
};

module.exports = {
  generateCertificateNumber,
  generateVerificationCode,
  issueCertificate,
  getUserCertificates,
  verifyCertificate,
  revokeCertificate
};