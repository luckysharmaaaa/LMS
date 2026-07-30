/**
 * Breadcrumb Component
 * Navigation breadcrumb trail
 * @component
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MdNavigateNext } from 'react-icons/md';

const Breadcrumb = ({ items = [] }) => {
  const location = useLocation();

  if (items.length === 0) {
    return null;
  }

  return (
    <nav className="flex items-center gap-2 px-6 py-4 border-b border-secondary-700">
      {items.map((item, index) => (
        <div key={item.path} className="flex items-center gap-2">
          {item.path ? (
            <Link
              to={item.path}
              className="text-primary-400 hover:text-primary-300 transition-colors text-sm"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-secondary-300 text-sm">{item.label}</span>
          )}

          {index < items.length - 1 && (
            <MdNavigateNext className="text-secondary-500" size={16} />
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumb;