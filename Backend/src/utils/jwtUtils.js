/**
 * JWT Utility Functions
 * Token generation and verification
 * @module utils/jwtUtils
 */

const jwt = require('jsonwebtoken');
const env = require('../config/environment');
const logger = require('../config/logger');

/**
 * Generate JWT token
 * @param {object} payload - Token payload
 * @param {string} secret - Secret key
 * @param {string} expiresIn - Expiration time
 * @returns {string} JWT token
 */
const generateToken = (payload, secret = env.JWT_SECRET, expiresIn = env.JWT_EXPIRE) => {
  try {
    return jwt.sign(payload, secret, { expiresIn });
  } catch (error) {
    logger.error('Error generating JWT token:', error);
    throw error;
  }
};

/**
 * Verify JWT token
 * @param {string} token - JWT token
 * @param {string} secret - Secret key
 * @returns {object} Decoded token payload
 */
const verifyToken = (token, secret = env.JWT_SECRET) => {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    logger.error('Error verifying JWT token:', error);
    throw error;
  }
};

/**
 * Decode JWT token without verification
 * @param {string} token - JWT token
 * @returns {object} Decoded token payload
 */
const decodeToken = (token) => {
  return jwt.decode(token);
};

/**
 * Generate access and refresh tokens
 * @param {object} user - User object
 * @returns {object} Access and refresh tokens
 */
const generateTokenPair = (user) => {
  const payload = {
    userId: user._id,
    email: user.email,
    role: user.role
  };

  const accessToken = generateToken(
    payload,
    env.JWT_SECRET,
    env.JWT_EXPIRE
  );

  const refreshToken = generateToken(
    { ...payload, type: 'refresh' },
    env.JWT_REFRESH_SECRET,
    env.JWT_REFRESH_EXPIRE
  );

  return {
    accessToken,
    refreshToken,
    expiresIn: env.JWT_EXPIRE
  };
};

module.exports = {
  generateToken,
  verifyToken,
  decodeToken,
  generateTokenPair
};