/**
 * Course Service
 * API calls for course endpoints
 * @module services/courseService
 */

import api from './api';
import API_ENDPOINTS from '@/constants/apiEndpoints';

/**
 * Get all courses
 * @param {object} params - Query parameters
 * @returns {Promise<object>} Courses and pagination
 */
export const getAllCourses = (params) => {
  return api.get(API_ENDPOINTS.COURSES.GET_ALL, { params });
};

/**
 * Get course by ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Course details
 */
export const getCourseById = (courseId) => {
  return api.get(API_ENDPOINTS.COURSES.GET_ONE.replace(':id', courseId));
};

/**
 * Get instructor courses
 * @param {string} instructorId - Instructor ID
 * @param {object} params - Query parameters
 * @returns {Promise<object>} Instructor courses
 */
export const getInstructorCourses = (instructorId, params) => {
  return api.get(`/courses/instructor/${instructorId}`, { params });
};

/**
 * Create course
 * @param {object} data - Course data
 * @returns {Promise<object>} Created course
 */
export const createCourse = (data) => {
  return api.post(API_ENDPOINTS.COURSES.CREATE, data);
};

/**
 * Update course
 * @param {string} courseId - Course ID
 * @param {object} data - Update data
 * @returns {Promise<object>} Updated course
 */
export const updateCourse = (courseId, data) => {
  return api.put(API_ENDPOINTS.COURSES.UPDATE.replace(':id', courseId), data);
};

/**
 * Delete course
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Success message
 */
export const deleteCourse = (courseId) => {
  return api.delete(API_ENDPOINTS.COURSES.DELETE.replace(':id', courseId));
};

/**
 * Publish course
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Updated course
 */
export const publishCourse = (courseId) => {
  return api.post(API_ENDPOINTS.COURSES.PUBLISH.replace(':id', courseId));
};

/**
 * Unpublish course
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Updated course
 */
export const unpublishCourse = (courseId) => {
  return api.post(
    `/courses/${courseId}/unpublish`
  );
};

/**
 * Enroll in course
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Enrollment details
 */
export const enrollCourse = (courseId) => {
  return api.post(API_ENDPOINTS.COURSES.ENROLL.replace(':id', courseId));
};

/**
 * Get enrolled courses
 * @param {object} params - Query parameters
 * @returns {Promise<object>} Enrolled courses
 */
export const getEnrolledCourses = (params) => {
  return api.get(API_ENDPOINTS.COURSES.GET_ENROLLED, { params });
};

/**
 * Search courses
 * @param {string} query - Search query
 * @returns {Promise<object>} Search results
 */
export const searchCourses = (query) => {
  return api.get(API_ENDPOINTS.COURSES.SEARCH, { params: { q: query } });
};

export default {
  getAllCourses,
  getCourseById,
  getInstructorCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  publishCourse,
  unpublishCourse,
  enrollCourse,
  getEnrolledCourses,
  searchCourses
};