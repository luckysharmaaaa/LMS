/**
 * Request Logger Middleware
 * Logs all incoming requests
 * @module middlewares/requestLogger
 */

const morgan = require('morgan');
const logger = require('../config/logger');
const env = require('../config/environment');

// Custom Morgan token for request ID
morgan.token('request-id', (req) => req.id || 'N/A');

// Morgan stream for Winston
const morganStream = {
  write: (message) => {
    logger.info(message.trim());
  }
};

// Morgan format
const format =
  env.isDevelopment
    ? 'dev'
    : ':request-id :remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms';

const requestLogger = morgan(format, {
  stream: morganStream
});

module.exports = requestLogger;