/**
 * Error Handler Utility
 * Centralized error handling
 * @module utils/errorHandler
 */

import MESSAGES from '@/constants/messages';

/**
 * Get error message from error object or status code
 * @param {Error|object} error - Error object
 * @returns {string} Error message
 */
export const getErrorMessage = (error) => {
  if (typeof error === 'string') {
    return error;
  }

  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  if (error?.message) {
    return error.message;
  }

  const statusCode = error?.response?.status;
  switch (statusCode) {
    case 400:
      return MESSAGES.ERROR.VALIDATION_ERROR;
    case 401:
      return MESSAGES.ERROR.UNAUTHORIZED;
    case 403:
      return MESSAGES.ERROR.FORBIDDEN;
    case 404:
      return MESSAGES.ERROR.USER_NOT_FOUND;
    case 409:
      return MESSAGES.ERROR.USER_ALREADY_EXISTS;
    case 500:
      return MESSAGES.ERROR.SERVER_ERROR;
    default:
      return MESSAGES.ERROR.SERVER_ERROR;
  }
};

/**
 * Handle API error
 * @param {Error} error - Error object
 * @param {function} showErrorToast - Toast function
 */
export const handleApiError = (error, showErrorToast) => {
  const message = getErrorMessage(error);
  showErrorToast(message);
};