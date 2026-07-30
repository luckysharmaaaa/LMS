/**
 * Skeleton Component
 * Loading skeleton for placeholder content
 * @component
 */

import React from 'react';

const Skeleton = ({ variant = 'text', count = 1, className = '' }) => {
  const variants = {
    text: 'h-4 bg-secondary-700 rounded w-full',
    circle: 'w-10 h-10 bg-secondary-700 rounded-full',
    card: 'h-64 bg-secondary-700 rounded-lg'
  };

  const baseClass = 'animate-pulse-custom';
  const variantClass = variants[variant];

  if (count > 1) {
    return (
      <div className={`space-y-3 ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`${baseClass} ${variantClass}`} />
        ))}
      </div>
    );
  }

  return <div className={`${baseClass} ${variantClass} ${className}`} />;
};

export default Skeleton;