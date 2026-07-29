/**
 * Status Constants
 * Defines all status values used in the system
 * @module constants/statusConstants
 */

const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BANNED: 'banned',
  PENDING_VERIFICATION: 'pending_verification'
};

const COURSE_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived'
};

const ENROLLMENT_STATUS = {
  ENROLLED: 'enrolled',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  DROPPED: 'dropped'
};

const QUIZ_SUBMISSION_STATUS = {
  PENDING: 'pending',
  SUBMITTED: 'submitted',
  EVALUATED: 'evaluated'
};

const ASSIGNMENT_SUBMISSION_STATUS = {
  NOT_SUBMITTED: 'not_submitted',
  SUBMITTED: 'submitted',
  GRADED: 'graded'
};

module.exports = {
  USER_STATUS,
  COURSE_STATUS,
  ENROLLMENT_STATUS,
  QUIZ_SUBMISSION_STATUS,
  ASSIGNMENT_SUBMISSION_STATUS
};