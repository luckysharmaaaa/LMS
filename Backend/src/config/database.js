/**
 * MongoDB Database Configuration
 * Handles database connection and initialization
 * @module config/database
 */

const mongoose = require('mongoose');
const env = require('./environment');
const logger = require('./logger');

/**
 * Connect to MongoDB
 * @returns {Promise<void>}
 */
const connectDatabase = async () => {
  try {
    const mongoUri = env.isTesting
      ? env.MONGODB_TEST_URI
      : env.MONGODB_URI;

    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000
    };

    await mongoose.connect(mongoUri, options);

    logger.info(`✓ MongoDB connected to ${mongoUri}`);

    // Handle connection events
    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠ MongoDB disconnected');
    });

    mongoose.connection.on('error', (error) => {
      logger.error('✗ MongoDB connection error:', error);
    });

    return mongoose.connection;
  } catch (error) {
    logger.error('✗ MongoDB connection failed:', error);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB
 * @returns {Promise<void>}
 */
const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();
    logger.info('✓ MongoDB disconnected');
  } catch (error) {
    logger.error('✗ MongoDB disconnection error:', error);
  }
};

module.exports = {
  connectDatabase,
  disconnectDatabase
};