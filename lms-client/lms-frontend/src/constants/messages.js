/**
 * Messages Constants
 * Centralized message definitions
 * @module constants/messages
 */

const MESSAGES = {
  // Success
  SUCCESS: {
    LOGIN: 'Login successful!',
    LOGOUT: 'Logout successful!',
    REGISTRATION: 'Registration successful! Welcome to our platform.',
    OPERATION: 'Operation completed successfully!',
    CREATED: 'Resource created successfully!',
    UPDATED: 'Resource updated successfully!',
    DELETED: 'Resource deleted successfully!'
  },

  // Errors
  ERROR: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_NOT_FOUND: 'User not found',
    USER_ALREADY_EXISTS: 'User already exists',
    UNAUTHORIZED: 'You are not authorized to access this resource',
    FORBIDDEN: 'Access denied',
    SERVER_ERROR: 'An error occurred. Please try again later.',
    NETWORK_ERROR: 'Network error. Please check your connection.',
    VALIDATION_ERROR: 'Please check the form and correct any errors.',
    TOKEN_EXPIRED: 'Your session has expired. Please login again.',
    INVALID_TOKEN: 'Invalid token. Please login again.'
  },

  // Info
  INFO: {
    LOADING: 'Loading...',
    PROCESSING: 'Processing...',
    NO_DATA: 'No data available',
    CONFIRM_DELETE: 'Are you sure you want to delete this?'
  }
};

export default MESSAGES;