/**
 * API Endpoints Constants
 * Centralized API endpoint definitions
 * @module constants/apiEndpoints
 */

const API_ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    GET_ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    CHANGE_PASSWORD: '/auth/change-password'
  },

  // Categories
  CATEGORIES: {
    GET_ALL: '/categories',
    GET_ACTIVE: '/categories/active',
    GET_ONE: '/categories/:id',
    CREATE: '/categories',
    UPDATE: '/categories/:id',
    DELETE: '/categories/:id'
  },

  // Courses
  COURSES: {
    GET_ALL: '/courses',
    GET_ONE: '/courses/:id',
    CREATE: '/courses',
    UPDATE: '/courses/:id',
    DELETE: '/courses/:id',
    PUBLISH: '/courses/:id/publish',
    UNPUBLISH: '/courses/:id/unpublish',
    ENROLL: '/courses/:id/enroll',
    GET_ENROLLED: '/courses/enrolled',
    SEARCH: '/courses/search',
    GET_INSTRUCTOR: '/courses/instructor/:instructorId'
  },

  // Users
  USERS: {
    GET_ALL: '/users',
    GET_ONE: '/users/:id',
    UPDATE: '/users/:id',
    DELETE: '/users/:id'
  }
};

export default API_ENDPOINTS;