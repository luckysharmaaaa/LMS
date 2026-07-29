/**
 * EmptyState Component
 * Displays when no data is available
 * @component
 */

import React from 'react';
import { MdInbox } from 'react-icons/md';

const EmptyState = ({ 
  icon: Icon = MdInbox, 
  title = 'No data found', 
  description = 'There is no data to display at the moment', 
  action = null 
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Icon className="w-16 h-16 text-secondary-600 mb-4" />
      <h3 className="text-lg font-semibold text-secondary-100 mb-2">{title}</h3>
      <p className="text-secondary-400 text-sm mb-6 text-center max-w-sm">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;