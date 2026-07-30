/**
 * Auth Service
 * API calls for authentication
 * @module services/authService
 */

import api from './api';
import API_ENDPOINTS from '@/constants/apiEndpoints';

/**
 * Register user
 * @param {object} data - Registration data
 * @returns {Promise<object>} User and tokens
 */
export const registerUser = (data) => {
  return api.post(API_ENDPOINTS.AUTH.REGISTER, data);
};

/**
 * Login user
 * @param {object} data - Login data
 * @returns {Promise<object>} User and tokens
 */
export const loginUser = (data) => {
  return api.post(API_ENDPOINTS.AUTH.LOGIN, data);
};

/**
 * Logout user
 * @returns {Promise<object>} Success message
 */
export const logoutUser = () => {
  return api.post(API_ENDPOINTS.AUTH.LOGOUT);
};

/**
 * Refresh token
 * @param {string} refreshToken - Refresh token
 * @returns {Promise<object>} New tokens
 */
export const refreshToken = (refreshToken) => {
  return api.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN, { refreshToken });
};

/**
 * Get current user
 * @returns {Promise<object>} Current user data
 */
export const getCurrentUser = () => {
  return api.get(API_ENDPOINTS.AUTH.GET_ME);
};

/**
 * Forgot password
 * @param {string} email - User email
 * @returns {Promise<object>} Success message
 */
export const forgotPassword = (email) => {
  return api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
};

/**
 * Reset password
 * @param {object} data - Reset data
 * @returns {Promise<object>} Success message
 */
export const resetPassword = (data) => {
  return api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data);
};

/**
 * Change password
 * @param {object} data - Change password data
 * @returns {Promise<object>} Success message
 */
export const changePassword = (data) => {
  return api.post(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, data);
};

export default {
  registerUser,
  loginUser,
  logoutUser,
  refreshToken,
  getCurrentUser,
  forgotPassword,
  resetPassword,
  changePassword
};