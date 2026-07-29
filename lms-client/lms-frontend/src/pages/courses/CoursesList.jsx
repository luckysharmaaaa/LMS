/**
 * Courses List Page
 * Browse and filter available courses
 * @component
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdSearch,
  MdFilterList,
  MdBook,
  MdPeople,
  MdStar,
  MdClose
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, getCoursesStart, getCoursesSuccess, getCoursesFailure } from '@/redux/slices/courseSlice';
import * as courseService from '@/services/courseService';
import * as categoryService from '@/services/categoryService';
import { useNotification } from '@/hooks/useNotification';
import { formatCurrency } from '@/utils/formatters';

const CourseCard = ({ course }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
    >
      <Link to={`/course/${course._id}`}>
        <Card className="h-full overflow-hidden flex flex-col cursor-pointer">
          {/* Course Image */}
          <div className="w-full h-40 bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center border-b border-secondary-700">
            <MdBook className="text-5xl text-primary-400/30" />
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex flex-col">
            {/* Category */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-1 rounded">
                {course.category?.name}
              </span>
              <div className="flex items-center gap-1">
                <MdStar className="text-warning-400" size={16} />
                <span className="text-xs text-secondary-300">
                  {course.averageRating?.toFixed(1) || 'N/A'}
                </span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-white font-semibold mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
              {course.title}
            </h3>

            {/* Instructor */}
            <p className="text-sm text-secondary-400 mb-4">
              by {course.instructor?.firstName} {course.instructor?.lastName}
            </p>

            {/* Footer */}
            <div className="mt-auto space-y-3">
              {/* Stats */}
              <div className="flex items-center justify-between text-xs text-secondary-400">
                <div className="flex items-center gap-1">
                  <MdPeople size={14} />
                  <span>{course.enrollmentCount || 0} students</span>
                </div>
                <span>{course.duration?.value} {course.duration?.unit}</span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  {course.isPaid ? (
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">
                        {formatCurrency(course.discountedPrice || course.price)}
                      </span>
                      {course.discount?.percentage > 0 && (
                        <span className="text-xs line-through text-secondary-500">
                          {formatCurrency(course.price)}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-success-400">Free</span>
                  )}
                </div>
                <Button size="sm" variant="outlined">
                  Enroll
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};

const CoursesList = () => {
  const dispatch = useDispatch();
  const { courses, pagination, filters, loading } = useSelector((state) => state.course);
  const { activeCategories } = useSelector((state) => state.category);
  const { showError } = useNotification();
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(filters.search || '');

  useEffect(() => {
    fetchCourses();
    if (activeCategories.length === 0) {
      fetchCategories();
    }
  }, []);

  useEffect(() => {
    const delayTimer = setTimeout(() => {
      fetchCourses();
    }, 300);

    return () => clearTimeout(delayTimer);
  }, [filters]);

  const fetchCourses = async () => {
    try {
      dispatch(getCoursesStart());
      const response = await courseService.getAllCourses({
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      });
      dispatch(getCoursesSuccess(response.data));
    } catch (error) {
      dispatch(getCoursesFailure(error.message));
      showError('Failed to load courses');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryService.getActiveCategories();
      // Dispatch to category slice (implement if needed)
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const handleSearch = (value) => {
    setSearchInput(value);
    dispatch(setFilters({ search: value }));
  };

  const handleFilterChange = (filterName, value) => {
    dispatch(setFilters({ [filterName]: value }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Explore Courses</h1>
          <p className="text-secondary-400">Discover thousands of courses to enhance your skills</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <MdSearch className="absolute left-4 top-3 text-secondary-500" size={20} />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchInput}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-2 bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            />
          </div>

          {/* Filter Toggle */}
          <Button
            variant="secondary"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <MdFilterList /> Filters
          </Button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card className="space-y-4">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-secondary-300 mb-2">
                  Category
                </label>
                <select
                  value={filters.category || ''}
                  onChange={(e) => handleFilterChange('category', e.target.value || null)}
                  className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                >
                  <option value="">All Categories</option>
                  {activeCategories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Level Filter */}
              <div>
                <label className="block text-sm font-medium text-secondary-300 mb-2">
                  Level
                </label>
                <select
                  value={filters.level || ''}
                  onChange={(e) => handleFilterChange('level', e.target.value || null)}
                  className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                >
                  <option value="">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Results Count */}
        <div className="flex justify-between items-center">
          <p className="text-secondary-400 text-sm">
            Showing {courses.length} of {pagination.total} courses
          </p>
        </div>

        {/* Courses Grid */}
        {loading && !courses.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} variant="card" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <EmptyState
            title="No courses found"
            description="Try adjusting your filters or search terms"
          />
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: pagination.pages }).map((_, i) => (
              <Button
                key={i + 1}
                variant={pagination.page === i + 1 ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => dispatch(setFilters({ page: i + 1 }))}
              >
                {i + 1}
              </Button>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CoursesList;