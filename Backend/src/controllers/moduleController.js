/**
 * Module Controller
 * Handles module endpoints
 * @module controllers/moduleController
 */

const moduleService = require('../services/moduleService');
const courseService = require('../services/courseService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const ErrorResponse = require('../utils/errorResponse');
const logger = require('../config/logger');

/**
 * Get modules by course
 * GET /api/modules/course/:courseId
 */
const getModulesByCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const modules = await moduleService.getModulesByCourse(courseId);

  new SuccessResponse(modules, 'Modules retrieved successfully', 200).send(res);
});

/**
 * Get module by ID
 * GET /api/modules/:id
 */
const getModuleById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const module = await moduleService.getModuleById(id);

  new SuccessResponse(module, 'Module retrieved successfully', 200).send(res);
});

/**
 * Create module
 * POST /api/modules
 */
const createModule = asyncHandler(async (req, res) => {
  const { courseId, ...moduleData } = req.validatedData;

  // Verify course exists and user is instructor
  const course = await courseService.getCourseById(courseId);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to create modules for this course',
      403
    );
  }

  const module = await moduleService.createModule({
    ...moduleData,
    course: courseId
  });

  logger.info(`Module created: ${module._id}`);

  new SuccessResponse(module, 'Module created successfully', 201).send(res);
});

/**
 * Update module
 * PUT /api/modules/:id
 */
const updateModule = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const module = await moduleService.getModuleById(id);
  const course = await courseService.getCourseById(module.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to update this module',
      403
    );
  }

  const updatedModule = await moduleService.updateModule(id, updateData);

  logger.info(`Module updated: ${id}`);

  new SuccessResponse(updatedModule, 'Module updated successfully', 200).send(res);
});

/**
 * Delete module
 * DELETE /api/modules/:id
 */
const deleteModule = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const module = await moduleService.getModuleById(id);
  const course = await courseService.getCourseById(module.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to delete this module',
      403
    );
  }

  await moduleService.deleteModule(id);

  logger.info(`Module deleted: ${id}`);

  new SuccessResponse(null, 'Module deleted successfully', 200).send(res);
});

module.exports = {
  getModulesByCourse,
  getModuleById,
  createModule,
  updateModule,
  deleteModule
};