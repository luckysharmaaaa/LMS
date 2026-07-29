/**
 * Role Constants
 * Role definitions and permissions
 * @module constants/roleConstants
 */

const ROLES = {
  ADMIN: 'admin',
  INSTRUCTOR: 'instructor',
  LEARNER: 'learner'
};

const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.INSTRUCTOR]: 'Instructor',
  [ROLES.LEARNER]: 'Learner'
};

const ROLE_COLORS = {
  [ROLES.ADMIN]: 'bg-error-500',
  [ROLES.INSTRUCTOR]: 'bg-warning-500',
  [ROLES.LEARNER]: 'bg-success-500'
};

export { ROLES, ROLE_LABELS, ROLE_COLORS };