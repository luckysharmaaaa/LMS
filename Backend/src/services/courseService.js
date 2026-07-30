/**
 * Course Service
 * Business logic for course operations
 * @module services/courseService
 */

const courseRepository = require('../repositories/courseRepository');
const logger = require('../config/logger');
const ErrorResponse = require('../utils/errorResponse');

/**
 * Get all courses
 * @param {object} options - Query options
 * @returns {Promise<object>} Courses and pagination
 */
const getAllCourses = async (options) => {
  try {
    return await courseRepository.findAllCourses(options);
  } catch (error) {
    logger.error('Error getting courses:', error);
    throw error;
  }
};

/**
 * Get course by ID
 * @param {string} courseId - Course ID
 * @returns {Promise<object>} Course
 */
const getCourseById = async (courseId) => {
  try {
    return await courseRepository.findCourseById(courseId);
  } catch (error) {
    logger.error('Error getting course:', error);
    throw error;
  }
};

/**
 * Get instructor courses
 * @param {string} instructorId - Instructor ID
 * @param {object} options - Query options
 * @returns {Promise<object>} Courses and pagination
 */
const getInstructorCourses = async (instructorId, options) => {
  try {
    return await courseRepository.getInstructorCourses(instructorId, options);
  } catch (error) {
    logger.error('Error getting instructor courses:', error);
    throw error;
  }
};

/**
 * Create course
 * @param {object} courseData - Course data
 * @returns {Promise<object>} Created course
 */
const createCourse = async (courseData) => {
  try {
    return await courseRepository.createCourse(courseData);
  } catch (error) {
    logger.error('Error creating course:', error);
    throw error;
  }
};

/**
 * Update course
 * @param {string} courseId - Course ID
 * @param {string} instructorId - Instructor ID
 * @param {object} updateData - Update data
 * @returns {Promise<object>} Updated course
 */
const updateCourse = async (courseId, instructorId, updateData) => {
  try {
    const course = await courseRepository.findCourseById(courseId);

    // Check if instructor owns this course
    if (course.instructor.toString() !== instructorId) {
      throw new ErrorResponse(
        'You do not have permission to update this course',
        403
      );
    }

    return await courseRepository.updateCourse(courseId, updateData);
  } catch (error) {
    logger.error('Error updating course:', error);
    throw error;
  }
};

/**
 * Delete course
 * @param {string} courseId - Course ID
 * @param {string} instructorId - Instructor ID
 * @returns {Promise<object>} Deleted course
 */
const deleteCourse = async (courseId, instructorId) => {
  try {
    const course = await courseRepository.findCourseById(courseId);

    // Check if instructor owns this course
    if (course.instructor.toString() !== instructorId) {
      throw new ErrorResponse(
        'You do not have permission to delete this course',
        403
      );
    }

    return await courseRepository.deleteCourse(courseId);
  } catch (error) {
    logger.error('Error deleting course:', error);
    throw error;
  }
};

/**
 * Publish course
 * @param {string} courseId - Course ID
 * @param {string} instructorId - Instructor ID
 * @returns {Promise<object>} Updated course
 */
const publishCourse = async (courseId, instructorId) => {
  try {
    const course = await courseRepository.findCourseById(courseId);

    // Check if instructor owns this course
    if (course.instructor.toString() !== instructorId) {
      throw new ErrorResponse(
        'You do not have permission to publish this course',
        403
      );
    }

    return await courseRepository.updateCourseStatus(courseId, 'published');
  } catch (error) {
    logger.error('Error publishing course:', error);
    throw error;
  }
};

/**
 * Unpublish course
 * @param {string} courseId - Course ID
 * @param {string} instructorId - Instructor ID
 * @returns {Promise<object>} Updated course
 */
const unpublishCourse = async (courseId, instructorId) => {
  try {
    const course = await courseRepository.findCourseById(courseId);

    // Check if instructor owns this course
    if (course.instructor.toString() !== instructorId) {
      throw new ErrorResponse(
        'You do not have permission to unpublish this course',
        403
      );
    }

    return await courseRepository.updateCourseStatus(courseId, 'draft');
  } catch (error) {
    logger.error('Error unpublishing course:', error);
    throw error;
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  getInstructorCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  publishCourse,
  unpublishCourse
};