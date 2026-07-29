/**
 * Dashboard Page
 * Routes to appropriate dashboard based on user role
 * @component
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/constants/roleConstants';
import AdminDashboard from './AdminDashboard';
import InstructorDashboard from './InstructorDashboard';
import LearnerDashboard from './LearnerDashboard';
import Loader from '@/components/common/Loader';

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case ROLES.ADMIN:
      return <AdminDashboard />;
    case ROLES.INSTRUCTOR:
      return <InstructorDashboard />;
    case ROLES.LEARNER:
      return <LearnerDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default Dashboard;