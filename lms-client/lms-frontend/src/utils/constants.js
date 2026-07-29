/**
 * Utility Constants
 * General utility constants
 * @module utils/constants
 */

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  SERVER_ERROR: 500
};

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'lms_access_token',
  REFRESH_TOKEN: 'lms_refresh_token',
  USER: 'lms_user',
  THEME: 'lms_theme',
  PREFERENCES: 'lms_preferences'
};

const THEMES = {
  LIGHT: 'light',
  DARK: 'dark'
};

const ROUTE_PATHS = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD: '/dashboard',
  COURSES: '/courses',
  PROFILE: '/profile',
  SETTINGS: '/settings'
};

export {
  HTTP_STATUS,
  STORAGE_KEYS,
  THEMES,
  ROUTE_PATHS
};