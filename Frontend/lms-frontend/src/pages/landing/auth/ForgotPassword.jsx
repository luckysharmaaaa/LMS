/**
 * Forgot Password Page
 * Password recovery form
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
import { useNotification } from '@/hooks/useNotification';
import { getErrorMessage } from '@/utils/errorHandler';
import * as authService from '@/services/authService';

const forgotPasswordValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required')
});

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: ''
    },
    validationSchema: forgotPasswordValidationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        await authService.forgotPassword(values.email);
        showSuccess('Password reset link sent to your email!');
        setSubmitted(true);
      } catch (error) {
        const errorMessage = getErrorMessage(error);
        showError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 to-secondary-800 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back Button */}
        <button
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 text-secondary-400 hover:text-secondary-300 mb-8 transition-colors"
        >
          <MdArrowBack /> Back to Login
        </button>

        <Card className="bg-secondary-800/50 backdrop-blur-md border border-secondary-700">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
            <p className="text-secondary-400">Enter your email to receive a password reset link</p>
          </div>

          {!submitted ? (
            <>
              {/* Form */}
              <form onSubmit={formik.handleSubmit} className="space-y-6">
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

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="md"
                  loading={isLoading}
                  disabled={isLoading || !formik.isValid}
                  className="w-full"
                >
                  Send Reset Link
                </Button>
              </form>

              {/* Footer */}
              <div className="mt-6 border-t border-secondary-700 pt-6 text-center">
                <p className="text-secondary-400 text-sm">
                  Remember your password?{' '}
                  <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
                    Sign in
                  </Link>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Success Message */}
              <div className="bg-success-900/20 border border-success-500/30 rounded-lg p-4 mb-6">
                <p className="text-success-400 text-sm">
                  Password reset link has been sent to your email. Please check your inbox and follow the instructions to reset your password.
                </p>
              </div>

              {/* Action Button */}
              <Button
                onClick={() => navigate('/login')}
                size="md"
                className="w-full"
              >
                Back to Login
              </Button>
            </>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;