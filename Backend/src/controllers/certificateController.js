/**
 * Certificate Controller
 * Handles certificate endpoints
 * @module controllers/certificateController
 */

const certificateService = require('../services/certificateService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const logger = require('../config/logger');

/**
 * Get user certificates
 * GET /api/certificates
 */
const getUserCertificates = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, isActive = true } = req.query;

  const result = await certificateService.getUserCertificates(
    req.user.userId,
    {
      page: parseInt(page),
      limit: parseInt(limit),
      isActive: isActive === 'true'
    }
  );

  new SuccessResponse(result, 'Certificates retrieved successfully', 200).send(res);
});

/**
 * Verify certificate
 * GET /api/certificates/verify/:certificateNumber
 */
const verifyCertificate = asyncHandler(async (req, res) => {
  const { certificateNumber } = req.params;

  const certificate = await certificateService.verifyCertificate(
    certificateNumber
  );

  new SuccessResponse(
    certificate,
    'Certificate verified successfully',
    200
  ).send(res);
});

module.exports = {
  getUserCertificates,
  verifyCertificate
};