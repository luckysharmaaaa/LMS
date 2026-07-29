/**
 * Header Component
 * Top navigation header
 * @component
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdLogout,
  MdBell,
  MdPerson,
  MdDarkMode,
  MdLightMode,
  MdSettings
} from 'react-icons/md';
import { useAuth } from '@/hooks/useAuth';
import { useContext } from 'react';
import ThemeContext from '@/contexts/ThemeContext';
import { THEMES } from '@/utils/constants';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-secondary-800/80 backdrop-blur-md border-b border-secondary-700 sticky top-0 z-40">
      <div className="px-6 py-4 flex justify-between items-center">
        {/* Left Section */}
        <div className="flex-1" />

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-secondary-700 text-secondary-300 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {theme === THEMES.DARK ? (
              <MdLightMode size={20} />
            ) : (
              <MdDarkMode size={20} />
            )}
          </motion.button>

          {/* Notifications */}
          <motion.button
            className="p-2 rounded-lg hover:bg-secondary-700 text-secondary-300 relative transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <MdBell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full" />
          </motion.button>

          {/* Divider */}
          <div className="w-px h-6 bg-secondary-700" />

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-secondary-100">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-secondary-500 capitalize">{user?.role}</p>
            </div>

            {/* Avatar */}
            <motion.div
              className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold text-sm"
              whileHover={{ scale: 1.1 }}
            >
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </motion.div>
          </div>

          {/* Dropdown Menu */}
          <motion.div className="relative group">
            <button className="p-2 rounded-lg hover:bg-secondary-700 text-secondary-300 transition-colors">
              <MdSettings size={20} />
            </button>

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="absolute right-0 mt-2 w-48 bg-secondary-700 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all"
            >
              <Link
                to="/profile"
                className="flex items-center gap-2 px-4 py-2 text-secondary-300 hover:text-white hover:bg-secondary-600 transition-colors rounded-t-lg"
              >
                <MdPerson size={18} /> Profile
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-2 px-4 py-2 text-secondary-300 hover:text-white hover:bg-secondary-600 transition-colors"
              >
                <MdSettings size={18} /> Settings
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left flex items-center gap-2 px-4 py-2 text-error-400 hover:text-error-300 hover:bg-error-900/20 transition-colors rounded-b-lg border-t border-secondary-600"
              >
                <MdLogout size={18} /> Logout
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;