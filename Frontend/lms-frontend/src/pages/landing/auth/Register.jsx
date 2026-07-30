/**
 * Register Page
 * User registration form
 * @component
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { motion } from 'framer-motion';
import { MdArrowBack } from 'react-icons/md';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import { getErrorMessage } from '@/utils/errorHandler';
import * as authService from '@/services/authService';

const registerValidationSchema = Yup.object().shape({
  firstName: Yup.string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: Yup.string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
      'Password must contain uppercase, lowercase, number and special character'
    ),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
  role: Yup.string()
    .required('Role is required')
    .oneOf(['learner', 'instructor'], 'Invalid role'),
  acceptTerms: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions')
});

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'learner',
      acceptTerms: false
    },
    validationSchema: registerValidationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const response = await authService.registerUser({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          password: values.password,
          role: values.role,
          acceptTerms: values.acceptTerms
        });

        showSuccess('Registration successful!');
        navigate('/dashboard');
      } catch (error) {
        const errorMessage = getErrorMessage(error);
        showError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 to-secondary-800 flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-secondary-400 hover:text-secondary-300 mb-8 transition-colors"
        >
          <MdArrowBack /> Back to Home
        </button>

        <Card className="bg-secondary-800/50 backdrop-blur-md border border-secondary-700">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-secondary-400">Join our learning community</p>
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-secondary-300 mb-2">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                {...formik.getFieldProps('firstName')}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                placeholder="John"
              />
              {formik.touched.firstName && formik.errors.firstName && (
                <p className="text-error-400 text-sm mt-1">{formik.errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-secondary-300 mb-2">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                {...formik.getFieldProps('lastName')}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                placeholder="Doe"
              />
              {formik.touched.lastName && formik.errors.lastName && (
                <p className="text-error-400 text-sm mt-1">{formik.errors.lastName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-secondary-300 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                {...formik.getFieldProps('email')}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                placeholder="you@example.com"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-error-400 text-sm mt-1">{formik.errors.email}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-secondary-300 mb-2">
                I want to register as
              </label>
              <select
                id="role"
                {...formik.getFieldProps('role')}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              >
                <option value="learner">Learner</option>
                <option value="instructor">Instructor</option>
              </select>
              {formik.touched.role && formik.errors.role && (
                <p className="text-error-400 text-sm mt-1">{formik.errors.role}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-secondary-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                {...formik.getFieldProps('password')}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                placeholder="••••••••"
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-error-400 text-sm mt-1">{formik.errors.password}</p>
              )}
              <p className="text-xs text-secondary-400 mt-1">
                Must contain uppercase, lowercase, number and special character
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-secondary-300 mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                {...formik.getFieldProps('confirmPassword')}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                placeholder="••••••••"
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <p className="text-error-400 text-sm mt-1">{formik.errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                id="acceptTerms"
                type="checkbox"
                {...formik.getFieldProps('acceptTerms')}
                className="mt-1 w-4 h-4 bg-secondary-900 border border-secondary-600 rounded focus:ring-2 focus:ring-primary-500 cursor-pointer"
              />
              <label htmlFor="acceptTerms" className="text-sm text-secondary-300 cursor-pointer">
                I agree to the <span className="text-primary-400">Terms and Conditions</span>
              </label>
            </div>
            {formik.touched.acceptTerms && formik.errors.acceptTerms && (
              <p className="text-error-400 text-sm">{formik.errors.acceptTerms}</p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              size="md"
              loading={isLoading}
              disabled={isLoading || !formik.isValid}
              className="w-full mt-6"
            >
              Create Account
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 border-t border-secondary-700 pt-6 text-center">
            <p className="text-secondary-400 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Register;