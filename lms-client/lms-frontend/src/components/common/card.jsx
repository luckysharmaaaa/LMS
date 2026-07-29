/**
 * Card Component
 * Reusable card component for content containers
 * @component
 */

import React from 'react';
import { motion } from 'framer-motion';

const Card = React.forwardRef(
  ({ children, className = '', hover = true, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={`bg-secondary-800 rounded-lg border border-secondary-700 p-6 transition-all duration-200 ${
          hover ? 'hover:border-primary-500 hover:shadow-lg' : ''
        } ${className}`}
        whileHover={hover ? { y: -2 } : {}}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export default Card;