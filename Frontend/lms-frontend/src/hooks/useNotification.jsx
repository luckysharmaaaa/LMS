/**
 * useNotification Hook
 * Provides toast notification functionality
 * @module hooks/useNotification
 */

import { useCallback } from 'react';
import toast from 'react-hot-toast';

export const useNotification = () => {
  const showSuccess = useCallback((message) => {
    toast.success(message || 'Operation successful!', {
      duration: 4000,
      position: 'top-right'
    });
  }, []);

  const showError = useCallback((message) => {
    toast.error(message || 'An error occurred!', {
      duration: 4000,
      position: 'top-right'
    });
  }, []);

  const showInfo = useCallback((message) => {
    toast.custom(
      (t) => (
        <div className="flex items-center gap-2 px-4 py-3 bg-primary-500 text-white rounded-lg shadow-lg">
          {message}
        </div>
      ),
      {
        duration: 4000,
        position: 'top-right'
      }
    );
  }, []);

  const showWarning = useCallback((message) => {
    toast.custom(
      (t) => (
        <div className="flex items-center gap-2 px-4 py-3 bg-warning-500 text-white rounded-lg shadow-lg">
          {message}
        </div>
      ),
      {
        duration: 4000,
        position: 'top-right'
      }
    );
  }, []);

  return {
    showSuccess,
    showError,
    showInfo,
    showWarning,
    toast
  };
};

export default useNotification;