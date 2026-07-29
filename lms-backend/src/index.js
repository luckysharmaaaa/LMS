/**
 * Application Entry Point
 * Initializes and starts the Express server
 * @module index
 */

require('express-async-errors');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const env = require('./config/environment');
const logger = require('./config/logger');
const { connectDatabase } = require('./config/database');
const { errorHandler, asyncHandler } = require('./middlewares/errorHandler');
const requestLogger = require('./middlewares/requestLogger');
const apiRoutes = require('./routes');

const app = express();

// ====== MIDDLEWARE SETUP ======

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Compression
app.use(compression());

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request logging
app.use(requestLogger);

// Rate limiting
const limiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_REQUESTS,
  message: 'Too many requests from this IP, please try again later'
});

app.use('/api/', limiter);

// ====== ROUTES ======
app.use('/api', apiRoutes);

// ====== ERROR HANDLING ======
app.use(errorHandler);

// ====== DATABASE & SERVER START ======
const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();

    // Start server
    const server = app.listen(env.PORT, () => {
      logger.info(
        `✓ Server running on port ${env.PORT} in ${env.NODE_ENV} mode`
      );
      logger.info(`✓ API URL: ${env.API_URL}`);
    });

    // Graceful shutdown
    process.on('SIGTERM', async () => {
      logger.info('SIGTERM received. Starting graceful shutdown...');
      server.close(async () => {
        const { disconnectDatabase } = require('./config/database');
        await disconnectDatabase();
        logger.info('Server shut down gracefully');
        process.exit(0);
      });
    });

    process.on('SIGINT', async () => {
      logger.info('SIGINT received. Starting graceful shutdown...');
      server.close(async () => {
        const { disconnectDatabase } = require('./config/database');
        await disconnectDatabase();
        logger.info('Server shut down gracefully');
        process.exit(0);
      });
    });

    // Handle uncaught exceptions
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      process.exit(1);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
      process.exit(1);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;