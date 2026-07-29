/**
 * Role Constants
 * Defines all user roles in the system
 * @module constants/roleConstants
 */

const ROLES = {
  ADMIN: 'admin',
  INSTRUCTOR: 'instructor',
  LEARNER: 'learner'
};

const ROLE_HIERARCHY = {
  [ROLES.ADMIN]: 3,
  [ROLES.INSTRUCTOR]: 2,
  [ROLES.LEARNER]: 1
};

const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    'manage_users',
    'manage_courses',
    'manage_categories',
    'manage_reports',
    'view_analytics',
    'manage_settings',
    'manage_notifications',
    'view_audit_logs'
  ],
  [ROLES.INSTRUCTOR]: [
    'create_course',
    'edit_own_course',
    'publish_course',
    'manage_lessons',
    'manage_quizzes',
    'manage_assignments',
    'grade_assignments',
    'view_progress'
  ],
  [ROLES.LEARNER]: [
    'enroll_course',
    'view_courses',
    'complete_lesson',
    'take_quiz',
    'submit_assignment',
    'view_progress',
    'view_certificate'
  ]
};

module.exports = {
  ROLES,
  ROLE_HIERARCHY,
  ROLE_PERMISSIONS
};