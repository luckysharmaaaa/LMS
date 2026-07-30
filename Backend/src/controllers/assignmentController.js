/**
 * Assignment Controller
 * Handles assignment endpoints
 * @module controllers/assignmentController
 */

const assignmentService = require('../services/assignmentService');
const courseService = require('../services/courseService');
const { asyncHandler } = require('../middlewares/errorHandler');
const SuccessResponse = require('../utils/successResponse');
const ErrorResponse = require('../utils/errorResponse');
const logger = require('../config/logger');

/**
 * Get assignment by ID
 * GET /api/assignments/:id
 */
const getAssignmentById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const assignment = await assignmentService.getAssignmentById(id);

  new SuccessResponse(assignment, 'Assignment retrieved successfully', 200).send(res);
});

/**
 * Get assignments by lesson
 * GET /api/assignments/lesson/:lessonId
 */
const getAssignmentsByLesson = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;

  const assignments = await assignmentService.getAssignmentsByLesson(lessonId);

  new SuccessResponse(assignments, 'Assignments retrieved successfully', 200).send(res);
});

/**
 * Create assignment
 * POST /api/assignments
 */
const createAssignment = asyncHandler(async (req, res) => {
  const { courseId, ...assignmentData } = req.validatedData;

  const course = await courseService.getCourseById(courseId);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to create assignments for this course',
      403
    );
  }

  const assignment = await assignmentService.createAssignment({
    ...assignmentData,
    course: courseId
  });

  logger.info(`Assignment created: ${assignment._id}`);

  new SuccessResponse(assignment, 'Assignment created successfully', 201).send(res);
});

/**
 * Update assignment
 * PUT /api/assignments/:id
 */
const updateAssignment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const assignment = await assignmentService.getAssignmentById(id);
  const course = await courseService.getCourseById(assignment.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to update this assignment',
      403
    );
  }

  const updatedAssignment = await assignmentService.updateAssignment(id, updateData);

  logger.info(`Assignment updated: ${id}`);

  new SuccessResponse(updatedAssignment, 'Assignment updated successfully', 200).send(res);
});

/**
 * Delete assignment
 * DELETE /api/assignments/:id
 */
const deleteAssignment = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const assignment = await assignmentService.getAssignmentById(id);
  const course = await courseService.getCourseById(assignment.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to delete this assignment',
      403
    );
  }

  await assignmentService.deleteAssignment(id);

  logger.info(`Assignment deleted: ${id}`);

  new SuccessResponse(null, 'Assignment deleted successfully', 200).send(res);
});

/**
 * Get user submission
 * GET /api/assignments/:assignmentId/submission
 */
const getUserSubmission = asyncHandler(async (req, res) => {
  const { assignmentId } = req.params;

  const submission = await assignmentService.getUserSubmission(
    req.user.userId,
    assignmentId
  );

  new SuccessResponse(
    submission,
    'Submission retrieved successfully',
    submission ? 200 : 404
  ).send(res);
});

/**
 * Submit assignment
 * POST /api/assignments/:id/submit
 */
const submitAssignment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const submissionData = req.validatedData;

  const submission = await assignmentService.submitAssignment(
    req.user.userId,
    id,
    submissionData
  );

  logger.info(`Assignment submitted by user ${req.user.userId}`);

  new SuccessResponse(submission, 'Assignment submitted successfully', 201).send(res);
});

/**
 * Get pending submissions
 * GET /api/assignments/:id/submissions/pending
 */
const getPendingSubmissions = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const assignment = await assignmentService.getAssignmentById(id);
  const course = await courseService.getCourseById(assignment.course);

  if (course.instructor.toString() !== req.user.userId && req.user.role !== 'admin') {
    throw new ErrorResponse(
      'You do not have permission to view submissions',
      403
    );
  }

  const submissions = await assignmentService.getPendingSubmissions(id);

  new SuccessResponse(submissions, 'Pending submissions retrieved successfully', 200).send(res);
});

/**
 * Grade submission
 * POST /api/assignments/submissions/:submissionId/grade
 */
const gradeSubmission = asyncHandler(async (req, res) => {
  const { submissionId } = req.params;
  const gradeData = req.validatedData;

  const submission = await assignmentService.gradeSubmission(
    submissionId,
    req.user.userId,
    gradeData
  );

  logger.info(`Assignment submission graded: ${submissionId}`);

  new SuccessResponse(submission, 'Submission graded successfully', 200).send(res);
});

module.exports = {
  getAssignmentById,
  getAssignmentsByLesson,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getUserSubmission,
  submitAssignment,
  getPendingSubmissions,
  gradeSubmission
};