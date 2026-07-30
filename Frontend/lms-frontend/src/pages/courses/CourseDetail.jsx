/**
 * Course Detail Page
 * Displays complete course information and learning interface
 * @component
 */

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdArrowBack,
  MdBook,
  MdPeople,
  MdStar,
  MdSchedule,
  MdPlayArrow,
  MdCheckCircle,
  MdFavoriteBorder,
  MdFavorite,
  MdShare,
  MdShoppingCart,
  MdVerified
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import Tabs from '@/components/common/Tabs';
import ProgressBar from '@/components/common/ProgressBar';
import { useNotification } from '@/hooks/useNotification';
import { useAuth } from '@/hooks/useAuth';
import * as courseService from '@/services/courseService';
import * as moduleService from '@/services/moduleService';
import { formatCurrency, truncateText } from '@/utils/formatters';

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [userProgress, setUserProgress] = useState(0);

  useEffect(() => {
    fetchCourseData();
  }, [courseId]);

  const fetchCourseData = async () => {
    try {
      setLoading(true);
      const courseResponse = await courseService.getCourseById(courseId);
      setCourse(courseResponse.data);

      // Fetch modules
      const modulesResponse = await moduleService.getModulesByCourse(courseId);
      setModules(modulesResponse.data || []);

      // Check enrollment status (mock for now)
      setIsEnrolled(false);
      setUserProgress(0);
    } catch (error) {
      console.error('Error fetching course:', error);
      showError('Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    try {
      // Implementation for enrollment
      showSuccess('Successfully enrolled in course!');
      setIsEnrolled(true);
    } catch (error) {
      showError('Failed to enroll in course');
    }
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-6">
          <Skeleton variant="card" />
          <Skeleton variant="text" count={5} className="mt-6" />
        </div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="p-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-2">Course not found</h1>
            <p className="text-secondary-400 mb-4">The course you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
          </div>
        </div>
      </Layout>
    );
  }

  const courseHero = (
    <div className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 border-b border-secondary-700">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-6 transition-colors"
        >
          <MdArrowBack /> Back to Courses
        </button>

        {/* Hero Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm">
                {course.category?.name}
              </span>
              {course.instructor?.firstName && (
                <span className="flex items-center gap-1 text-secondary-400 text-sm">
                  <MdVerified className="text-success-500" />
                  Verified Instructor
                </span>
              )}
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">{course.title}</h1>
            <p className="text-secondary-300 text-lg mb-6">{course.subtitle}</p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <MdStar className="text-warning-400" size={20} />
                <span className="text-white font-semibold">
                  {course.averageRating?.toFixed(1) || 'N/A'}
                </span>
                <span className="text-secondary-400 text-sm">
                  ({course.ratingCount} reviews)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <MdPeople className="text-primary-400" size={20} />
                <span className="text-white font-semibold">
                  {course.enrollmentCount?.toLocaleString()}
                </span>
                <span className="text-secondary-400 text-sm">students</span>
              </div>

              <div className="flex items-center gap-2">
                <MdClock className="text-info-400" size={20} />
                <span className="text-white font-semibold">
                  {course.duration?.value} {course.duration?.unit}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <MdBook className="text-success-400" size={20} />
                <span className="text-white font-semibold">
                  {modules.length} modules
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              {isEnrolled ? (
                <Button size="lg" className="flex items-center justify-center gap-2">
                  <MdPlayArrow /> Continue Learning
                </Button>
              ) : (
                <>
                  <Button
                    size="lg"
                    onClick={handleEnroll}
                    className="flex items-center justify-center gap-2"
                  >
                    {course.isPaid ? (
                      <>
                        <MdShoppingCart /> Enroll Now
                      </>
                    ) : (
                      <>
                        <MdPlayArrow /> Enroll for Free
                      </>
                    )}
                  </Button>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={handleToggleFavorite}
                  >
                    {isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
                  </Button>
                  <Button size="lg" variant="secondary">
                    <MdShare />
                  </Button>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Section - Course Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center"
          >
            <div className="w-full aspect-video bg-secondary-700 rounded-lg border border-secondary-600 flex items-center justify-center">
              <MdBook className="text-6xl text-primary-500/30" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );

  const tabsContent = [
    {
      label: 'Overview',
      content: (
        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">About this course</h3>
            <p className="text-secondary-300 leading-relaxed">{course.description}</p>
          </Card>

          {isEnrolled && userProgress > 0 && (
            <Card>
              <h3 className="text-xl font-bold text-white mb-4">Your Progress</h3>
              <ProgressBar progress={userProgress} color="primary" />
            </Card>
          )}

          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Instructor</h3>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-400">
                  {course.instructor?.firstName?.charAt(0)}
                  {course.instructor?.lastName?.charAt(0)}
                </span>
              </div>
              <div>
                <h4 className="text-white font-semibold">
                  {course.instructor?.firstName} {course.instructor?.lastName}
                </h4>
                <p className="text-secondary-400 text-sm">{course.instructor?.bio}</p>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      label: 'Curriculum',
      content: (
        <div className="space-y-4">
          {modules.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-secondary-400">No modules yet</p>
            </div>
          ) : (
            modules.map((module, index) => (
              <motion.div
                key={module._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {module.title}
                      </h4>
                      <p className="text-secondary-400 text-sm mb-3">
                        {module.lessonCount || 0} lessons
                      </p>
                      {isEnrolled && (
                        <ProgressBar progress={50} size="sm" />
                      )}
                    </div>
                    {isEnrolled && (
                      <Button
                        size="sm"
                        onClick={() => navigate(`/course/${courseId}/module/${module._id}`)}
                      >
                        <MdPlayArrow /> Start
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      )
    },
    {
      label: 'Reviews',
      content: (
        <Card>
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-white mb-2">Coming Soon</h3>
            <p className="text-secondary-400">Reviews will be available soon</p>
          </div>
        </Card>
      )
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      {courseHero}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs tabs={tabsContent} defaultTab={0} />
        </motion.div>
      </div>
    </Layout>
  );
};

export default CourseDetail;