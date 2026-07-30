/**
 * Application Routes
 * Defines all application routes
 * @module routes/index
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '@/components/common/auth/ProtectedRoute';
import { ROLES } from '@/constants/roleConstants';

// Public Pages
import Landing from '@/pages/landing/Landing';
import Login from "@/pages/landing/auth/Login";
import Register from "@/pages/landing/auth/Register";
import ForgotPassword from "@/pages/landing/auth/ForgotPassword";
// Protected Pages
import Dashboard from "@/pages/landing/dashboard/Dashboard";
import CoursesList from '@/pages/courses/CoursesList';
import CourseDetail from '@/pages/courses/CourseDetail';
import ProfilePage from '@/pages/profile/ProfilePage';
import SettingsPage from '@/pages/settings/SettingsPage';
import CertificatesPage from '@/pages/certificates/CertificatesPage';

// Learning Pages
import LearningInterface from '@/pages/learning/LearningInterface';
import QuizInterface from '@/pages/learning/QuizInterface';
import QuizResult from '@/pages/learning/QuizResult';
import AssignmentSubmission from '@/pages/learning/AssignmentSubmission';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Courses */}
        <Route path="/courses" element={<CoursesList />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />

        {/* Learning */}
        <Route
          path="/course/:courseId/module/:moduleId"
          element={<LearningInterface />}
        />
        <Route
          path="/course/:courseId/module/:moduleId/lesson/:lessonId"
          element={<LearningInterface />}
        />
        <Route path="/quiz/:quizId" element={<QuizInterface />} />
        <Route
          path="/quiz/:quizId/submission/:submissionId"
          element={<QuizInterface />}
        />
        <Route path="/quiz-result/:submissionId" element={<QuizResult />} />
        <Route
          path="/assignment/:assignmentId/submit"
          element={<AssignmentSubmission />}
        />

        {/* User */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/certificates" element={<CertificatesPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;