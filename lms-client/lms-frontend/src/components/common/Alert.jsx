/**
 * Alert Component
 * Alert/notification component
 * @component
 */

import React from 'react';
import { motion } from 'framer-motion';
import {
  MdCheckCircle,
  MdError,
  MdWarning,
  MdInfo,
  MdClose
} from 'react-icons/md';

const Alert = ({
  type = 'info',
  title,
  message,
  onClose = null,
  closeable = true
}) => {
  const alertConfigs = {
    success: {
      icon: MdCheckCircle,
      bgColor: 'bg-success-900/20',
      borderColor: 'border-success-500/30',
      textColor: 'text-success-400',
      iconColor: 'text-success-500'
    },
    error: {
      icon: MdError,
      bgColor: 'bg-error-900/20',
      borderColor: 'border-error-500/30',
      textColor: 'text-error-400',
      iconColor: 'text-error-500'
    },
    warning: {
      icon: MdWarning,
      bgColor: 'bg-warning-900/20',
      borderColor: 'border-warning-500/30',
      textColor: 'text-warning-400',
      iconColor: 'text-warning-500'
    },
    info: {
      icon: MdInfo,
      bgColor: 'bg-primary-900/20',
      borderColor: 'border-primary-500/30',
      textColor: 'text-primary-400',
      iconColor: 'text-primary-500'
    }
  };

  const config = alertConfigs[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${config.bgColor} ${config.borderColor} border rounded-lg p-4 flex gap-4 items-start`}
    >
      <Icon className={`${config.iconColor} flex-shrink-0 text-xl mt-0.5`} />

      <div className="flex-1">
        {title && (
          <h4 className={`font-semibold ${config.textColor} mb-1`}>
            {title}
          </h4>
        )}
        <p className="text-secondary-300 text-sm">{message}</p>
      </div>

      {closeable && onClose && (
        <button
          onClick={onClose}
          className={`${config.textColor} hover:opacity-70 transition-opacity flex-shrink-0`}
        >
          <MdClose size={20} />
        </button>
      )}
    </motion.div>
  );
};

export default Alert;