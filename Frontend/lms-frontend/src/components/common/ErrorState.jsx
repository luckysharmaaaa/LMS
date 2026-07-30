/**
 * ErrorState Component
 * Displays when an error occurs
 * @component
 */

import React from 'react';
import { MdError } from 'react-icons/md';
import Button from './Button';

const ErrorState = ({ 
  title = 'Something went wrong', 
  description = 'An error occurred while loading this content.', 
  onRetry = null,
  error = null
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <MdError className="w-16 h-16 text-error-500 mb-4" />
      <h3 className="text-lg font-semibold text-error-400 mb-2">{title}</h3>
      <p className="text-secondary-400 text-sm mb-2 text-center max-w-sm">{description}</p>
      {error && (
        <p className="text-error-400 text-xs mt-2 p-2 bg-error-900/20 rounded max-w-sm">
          {error}
        </p>
      )}
      {onRetry && (
        <Button onClick={onRetry} size="sm" className="mt-6">
          Try Again
        </Button>
      )}
    </div>
  );
};

export default ErrorState;