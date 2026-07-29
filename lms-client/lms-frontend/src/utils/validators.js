/**
 * Form Validators
 * Validation functions for form inputs
 * @module utils/validators
 */

export const emailValidator = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const passwordValidator = (password) => {
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  return {
    isValid: minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecial,
    checks: {
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumber,
      hasSpecial
    }
  };
};

export const nameValidator = (name) => {
  return name.length >= 2 && name.length <= 50;
};

export const phoneValidator = (phone) => {
  const regex = /^[0-9+\-\s()]*$/;
  return regex.test(phone) && phone.length >= 10;
};