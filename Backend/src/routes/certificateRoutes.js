/**
 * Certificate Routes
 * Defines all certificate endpoints
 * @module routes/certificateRoutes
 */

const express = require('express');
const certificateController = require('../controllers/certificateController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

// Protected routes
router.get('/', authenticate, certificateController.getUserCertificates);

// Public routes
router.get(
  '/verify/:certificateNumber',
  certificateController.verifyCertificate
);

module.exports = router;