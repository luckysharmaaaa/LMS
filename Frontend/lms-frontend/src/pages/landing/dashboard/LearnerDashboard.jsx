/**
 * Learner Dashboard Page
 * Main dashboard for learner/student users
 * @component
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdSchool,
  MdTrendingUp,
  MdBook,
  MdPlayArrow,
  MdCheckCircle,
  MdSchedule
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Breadcrumb from '@/components/common/Breadcrumb';
import Skeleton from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';

const StatCard = ({ icon: Icon, label, value, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-secondary-400 text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold text-white mt-2">{value}</p>
          </div>
          <div className="p-3 rounded-lg" style={{ backgroundColor: `${color}20` }}>
            <Icon className="text-2xl" style={{ color }} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

const CourseCard = ({ course, progress }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <Card className="overflow-hidden flex flex-col h-full">
        {/* Course Image */}
        <div className="w-full h-40 bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
          <MdBook className="text-5xl text-white/30" />
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="text-white font-semibold mb-2 line-clamp-2">{course.title}</h3>
          <p className="text-secondary-400 text-sm mb-4 flex-1">
            by {course.instructor?.firstName} {course.instructor?.lastName}
          </p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-secondary-400">Progress</span>
              <span className="text-xs font-semibold text-primary-400">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-secondary-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Action */}
          <Link to={`/course/${course._id}`} className="w-full">
            <Button size="sm" className="w-full flex items-center justify-center gap-2">
              <MdPlayArrow /> Continue Learning
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
};

const LearnerDashboard = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([
    {
      _id: '1',
      title: 'React Advanced Patterns',
      instructor: { firstName: 'John', lastName: 'Doe' },
      progress: 65
    },
    {
      _id: '2',
      title: 'Node.js Backend Development',
      instructor: { firstName: 'Jane', lastName: 'Smith' },
      progress: 42
    },
    {
      _id: '3',
      title: 'Web Design Fundamentals',
      instructor: { firstName: 'Mike', lastName: 'Johnson' },
      progress: 85
    }
  ]);

  const [stats, setStats] = useState({
    enrolledCourses: 3,
    completedCourses: 2,
    learningHours: 48,
    streak: 12
  });

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <Layout breadcrumb={<Breadcrumb items={breadcrumbItems} />}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Learning Dashboard</h1>
            <p className="text-secondary-400">Continue your learning journey</p>
          </div>
          <Link to="/courses">
            <Button className="flex items-center gap-2">
              <MdSchool /> Explore Courses
            </Button>
          </Link>
        </div>

        {/* Statistics Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <StatCard
            icon={MdBook}
            label="Enrolled Courses"
            value={stats.enrolledCourses}
            color="#0ea5e9"
          />
          <StatCard
            icon={MdCheckCircle}
            label="Completed Courses"
            value={stats.completedCourses}
            color="#22c55e"
          />
          <StatCard
            icon={MdClock}
            label="Learning Hours"
            value={stats.learningHours}
            color="#f59e0b"
          />
          <StatCard
            icon={MdTrendingUp}
            label="Learning Streak"
            value={`${stats.streak} days`}
            color="#8b5cf6"
          />
        </motion.div>

        {/* Enrolled Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">Continue Learning</h2>
          {enrolledCourses.length === 0 ? (
            <EmptyState
              title="No courses enrolled"
              description="Explore our course catalog and enroll in courses to get started"
              action={
                <Link to="/courses">
                  <Button>Browse Courses</Button>
                </Link>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  progress={course.progress}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </Layout>
  );
};

export default LearnerDashboard;