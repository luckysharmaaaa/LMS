/**
 * Sidebar Component
 * Navigation sidebar for authenticated users
 * @component
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdDashboard,
  MdSchool,
  MdLibraryBooks,
  MdPerson,
  MdSettings,
  MdLogout,
  MdMenu,
  MdClose,
  MdAdminPanelSettings,
  MdAddBox
} from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import { setSidebarOpen } from '@/redux/slices/uiSlice';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/constants/roleConstants';

const Sidebar = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { sidebarOpen } = useSelector((state) => state.ui);

  const menuItems = [
    {
      label: 'Dashboard',
      icon: MdDashboard,
      path: '/dashboard',
      roles: [ROLES.ADMIN, ROLES.INSTRUCTOR, ROLES.LEARNER]
    },
    {
      label: 'Courses',
      icon: MdSchool,
      path: '/courses',
      roles: [ROLES.ADMIN, ROLES.INSTRUCTOR, ROLES.LEARNER]
    },
    {
      label: 'My Courses',
      icon: MdLibraryBooks,
      path: '/my-courses',
      roles: [ROLES.INSTRUCTOR]
    },
    {
      label: 'Create Course',
      icon: MdAddBox,
      path: '/create-course',
      roles: [ROLES.INSTRUCTOR, ROLES.ADMIN]
    },
    {
      label: 'Admin Panel',
      icon: MdAdminPanelSettings,
      path: '/admin',
      roles: [ROLES.ADMIN]
    },
    {
      label: 'Profile',
      icon: MdPerson,
      path: '/profile',
      roles: [ROLES.ADMIN, ROLES.INSTRUCTOR, ROLES.LEARNER]
    },
    {
      label: 'Settings',
      icon: MdSettings,
      path: '/settings',
      roles: [ROLES.ADMIN, ROLES.INSTRUCTOR, ROLES.LEARNER]
    }
  ];

  const filteredMenuItems = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        onClick={() => dispatch(setSidebarOpen(!sidebarOpen))}
        className="fixed top-4 left-4 md:hidden z-50 p-2 bg-primary-500 text-white rounded-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {sidebarOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
      </motion.button>

      {/* Overlay */}
      {sidebarOpen && (
        <motion.div
          onClick={() => dispatch(setSidebarOpen(false))}
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-secondary-800 border-r border-secondary-700 z-40 md:static md:translate-x-0 overflow-y-auto"
      >
        {/* Logo */}
        <div className="p-6 border-b border-secondary-700">
          <Link to="/dashboard" className="text-2xl font-bold text-primary-400">
            LMS
          </Link>
          <p className="text-xs text-secondary-500 mt-1">Learning Management System</p>
        </div>

        {/* Navigation */}
        <nav className="p-6 space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => dispatch(setSidebarOpen(false))}
              >
                <motion.div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    active
                      ? 'bg-primary-500 text-white'
                      : 'text-secondary-300 hover:bg-secondary-700/50'
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-secondary-700 bg-secondary-800">
          <div className="text-xs text-secondary-500 mb-4">
            Logged in as <span className="text-primary-400 font-medium">{user?.firstName}</span>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;