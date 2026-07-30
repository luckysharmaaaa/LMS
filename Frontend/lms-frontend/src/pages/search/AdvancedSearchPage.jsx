/**
 * Advanced Search Page
 * Advanced course and instructor search with filters
 * @component
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdSearch,
  MdFilterList,
  MdClose,
  MdBook,
  MdPerson,
  MdStar,
  MdPlayArrow
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';
import ProgressBar from '@/components/common/ProgressBar';
import { useNotification } from '@/hooks/useNotification';
import { formatCurrency } from '@/utils/formatters';
import * as searchService from '@/services/searchService';

const AdvancedSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showError } = useNotification();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, total: 0 });
  const [activeTab, setActiveTab] = useState('courses');
  const [showFilters, setShowFilters] = useState(false);

  // Filter states
  const [filters, setFilters] = useState({
    query: searchParams.get('q') || '',
    category: searchParams.get('category') || '',
    level: searchParams.get('level') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minRating: searchParams.get('minRating') || '',
    sortBy: searchParams.get('sortBy') || 'relevance',
    page: 1
  });

  useEffect(() => {
    if (filters.query) {
      performSearch();
    }
  }, [filters]);

  const performSearch = async () => {
    try {
      setLoading(true);

      let response;
      if (activeTab === 'courses') {
        response = await searchService.searchCourses({
          ...filters,
          minPrice: filters.minPrice ? parseFloat(filters.minPrice) : null,
          maxPrice: filters.maxPrice ? parseFloat(filters.maxPrice) : null,
          minRating: filters.minRating ? parseFloat(filters.minRating) : null
        });
      } else {
        response = await searchService.searchInstructors({
          query: filters.query,
          page: filters.page,
          limit: 12
        });
      }

      setResults(response.data[activeTab === 'courses' ? 'courses' : 'instructors']);
      setPagination(response.data.pagination);
    } catch (error) {
      showError('Failed to perform search');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
      page: 1
    }));
  };

  const handleSearch = (value) => {
    handleFilterChange('query', value);
    setSearchParams({ q: value });
  };

  const handleClearFilters = () => {
    setFilters({
      query: filters.query,
      category: '',
      level: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
      sortBy: 'relevance',
      page: 1
    });
  };

  const CourseCard = ({ course }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        {/* Course Image */}
        <div className="w-full h-40 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-lg border border-primary-500/30 flex items-center justify-center mb-4">
          <MdBook className="text-5xl text-primary-400/30" />
        </div>

        {/* Content */}
        <h3 className="text-white font-semibold mb-1 line-clamp-2">{course.title}</h3>
        <p className="text-secondary-400 text-sm mb-3">
          by {course.instructor?.firstName} {course.instructor?.lastName}
        </p>

        {/* Rating and Students */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <MdStar className="text-warning-400" size={16} />
            <span className="text-white text-sm">
              {course.averageRating?.toFixed(1) || 'N/A'}
            </span>
          </div>
          <span className="text-secondary-500 text-xs">
            {course.enrollmentCount} students
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-white font-bold">
            {formatCurrency(course.price || 0)}
          </span>
          <Button size="sm" variant="outlined">
            <MdPlayArrow /> Enroll
          </Button>
        </div>
      </Card>
    </motion.div>
  );

  const InstructorCard = ({ instructor }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="text-center p-6">
        {/* Avatar */}
        <div className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-primary-400">
            {instructor.firstName?.charAt(0)}
            {instructor.lastName?.charAt(0)}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-white font-semibold mb-1">
          {instructor.firstName} {instructor.lastName}
        </h3>

        {/* Courses */}
        <p className="text-secondary-400 text-sm mb-4">
          {instructor.totalCoursesTaught} courses
        </p>

        {/* Bio */}
        <p className="text-secondary-400 text-xs mb-4 line-clamp-2">
          {instructor.bio}
        </p>

        {/* Action */}
        <Button size="sm" className="w-full">
          View Profile
        </Button>
      </Card>
    </motion.div>
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-4">Search</h1>

          {/* Search Bar */}
          <div className="relative">
            <MdSearch className="absolute left-4 top-3 text-secondary-500" size={20} />
            <input
              type="text"
              placeholder="Search courses, instructors..."
              value={filters.query}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </motion.div>

        {/* Tabs and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          {/* Tabs */}
          <div className="flex gap-4 border-b border-secondary-700">
            {['courses', 'instructors'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setResults([]);
                }}
                className={`px-4 py-2 font-medium capitalize transition-colors relative ${
                  activeTab === tab
                    ? 'text-primary-400'
                    : 'text-secondary-400 hover:text-secondary-300'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Filter Button */}
          <Button
            variant="secondary"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <MdFilterList /> Filters
          </Button>
        </motion.div>

        {/* Filters Panel */}
        {showFilters && activeTab === 'courses' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full px-3 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">All Categories</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="design">Design</option>
                  </select>
                </div>

                {/* Level Filter */}
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Level
                  </label>
                  <select
                    value={filters.level}
                    onChange={(e) => handleFilterChange('level', e.target.value)}
                    className="w-full px-3 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">All Levels</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Min Price
                  </label>
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    placeholder="Min"
                    className="w-full px-3 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Max Price
                  </label>
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    placeholder="Max"
                    className="w-full px-3 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Rating Filter */}
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Min Rating
                  </label>
                  <select
                    value={filters.minRating}
                    onChange={(e) => handleFilterChange('minRating', e.target.value)}
                    className="w-full px-3 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">All Ratings</option>
                    <option value="4">4+ Stars</option>
                    <option value="3">3+ Stars</option>
                    <option value="2">2+ Stars</option>
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full px-3 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price">Price: Low to High</option>
                    <option value="newest">Newest</option>
                    <option value="students">Most Popular</option>
                  </select>
                </div>

                {/* Clear Filters Button */}
                <div className="flex items-end">
                  <Button
                    variant="secondary"
                    onClick={handleClearFilters}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <MdClose /> Clear
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} variant="card" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <EmptyState
            title={`No ${activeTab} found`}
            description={`Try adjusting your search or filters`}
          />
        ) : (
          <>
            <motion.div
              className={`grid gap-6 mb-8 ${
                activeTab === 'courses'
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {activeTab === 'courses'
                ? results.map((course) => <CourseCard key={course._id} course={course} />)
                : results.map((instructor) => (
                    <InstructorCard key={instructor._id} instructor={instructor} />
                  ))}
            </motion.div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2">
                {Array.from({ length: pagination.pages }).map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={pagination.page === i + 1 ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => handleFilterChange('page', i + 1)}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default AdvancedSearchPage;