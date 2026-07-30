/**
 * Instructor Dashboard Page
 * Main dashboard for instructor users
 * @component
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdSchool,
  MdPeople,
  MdBarChart,
  MdAddBox,
  MdEdit,
  MdDelete,
  MdVisibility,
  MdMoreVert
} from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Breadcrumb from '@/components/common/Breadcrumb';
import Skeleton from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';
import * as courseService from '@/services/courseService';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';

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

const InstructorDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalEnrollments: 0
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await courseService.getInstructorCourses(user?.userId, {
        limit: 10
      });
      setCourses(response.data.courses || []);
      setStats({
        totalCourses: response.data.pagination?.total || 0,
        totalStudents: response.data.courses.reduce(
          (sum, course) => sum + (course.enrollmentCount || 0),
          0
        ),
        totalEnrollments: response.data.courses.reduce(
          (sum, course) => sum + (course.enrollmentCount || 0),
          0
        )
      });
    } catch (error) {
      console.error('Error fetching courses:', error);
      showError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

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
            <h1 className="text-3xl font-bold text-white mb-2">Instructor Dashboard</h1>
            <p className="text-secondary-400">Manage your courses and track student progress</p>
          </div>
          <Link to="/create-course">
            <Button className="flex items-center gap-2">
              <MdAddBox /> Create Course
            </Button>
          </Link>
        </div>

        {/* Statistics Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <StatCard
            icon={MdSchool}
            label="Total Courses"
            value={stats.totalCourses}
            color="#0ea5e9"
          />
          <StatCard
            icon={MdPeople}
            label="Total Students"
            value={stats.totalStudents.toLocaleString()}
            color="#f59e0b"
          />
          <StatCard
            icon={MdBarChart}
            label="Total Enrollments"
            value={stats.totalEnrollments.toLocaleString()}
            color="#22c55e"
          />
        </motion.div>

        {/* Courses List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Your Courses</h2>
              <Link to="/my-courses">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>

            {loading ? (
              <Skeleton variant="card" count={3} />
            ) : courses.length === 0 ? (
              <EmptyState
                title="No courses yet"
                description="Create your first course to get started"
                action={
                  <Link to="/create-course">
                    <Button>Create Course</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-3">
                {courses.map((course) => (
                  <motion.div
                    key={course._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary-700/50 hover:bg-secondary-700 transition-colors group"
                  >
                    <div className="flex-1">
                      <h3 className="text-white font-medium group-hover:text-primary-400 transition-colors">
                        {course.title}
                      </h3>
                      <div className="flex gap-4 mt-2 text-xs text-secondary-400">
                        <span>{course.enrollmentCount} students</span>
                        <span>•</span>
                        <span className={`px-2 py-0.5 rounded ${
                          course.isPublished
                            ? 'bg-success-900/30 text-success-400'
                            : 'bg-warning-900/30 text-warning-400'
                        }`}>
                          {course.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MdVisibility size={18} />
                      </Button>
                      <Link to={`/edit-course/${course._id}`}>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MdEdit size={18} />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this course?')) {
                            // Handle delete
                          }
                        }}
                      >
                        <MdDelete size={18} />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default InstructorDashboard;