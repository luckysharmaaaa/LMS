/**
 * Course Redux Slice
 * Manages course state
 * @module redux/slices/courseSlice
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  courses: [],
  selectedCourse: null,
  instructorCourses: [],
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  },
  loading: false,
  error: null,
  filters: {
    category: null,
    level: null,
    search: ''
  }
};

const courseSlice = createSlice({
  name: 'course',
  initialState,
  reducers: {
    // Get Courses
    getCoursesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getCoursesSuccess: (state, action) => {
      state.loading = false;
      state.courses = action.payload.courses;
      state.pagination = action.payload.pagination;
      state.error = null;
    },
    getCoursesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Get Single Course
    selectCourse: (state, action) => {
      state.selectedCourse = action.payload;
    },

    // Get Instructor Courses
    getInstructorCoursesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getInstructorCoursesSuccess: (state, action) => {
      state.loading = false;
      state.instructorCourses = action.payload.courses;
      state.pagination = action.payload.pagination;
      state.error = null;
    },
    getInstructorCoursesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create Course
    createCourseStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createCourseSuccess: (state, action) => {
      state.loading = false;
      state.instructorCourses.push(action.payload);
      state.error = null;
    },
    createCourseFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update Course
    updateCourseStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateCourseSuccess: (state, action) => {
      state.loading = false;
      const index = state.instructorCourses.findIndex(
        (c) => c._id === action.payload._id
      );
      if (index !== -1) {
        state.instructorCourses[index] = action.payload;
      }
      state.error = null;
    },
    updateCourseFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete Course
    deleteCourseStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteCourseSuccess: (state, action) => {
      state.loading = false;
      state.instructorCourses = state.instructorCourses.filter(
        (c) => c._id !== action.payload
      );
      state.error = null;
    },
    deleteCourseFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Set Filters
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },

    // Clear Error
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  getCoursesStart,
  getCoursesSuccess,
  getCoursesFailure,
  selectCourse,
  getInstructorCoursesStart,
  getInstructorCoursesSuccess,
  getInstructorCoursesFailure,
  createCourseStart,
  createCourseSuccess,
  createCourseFailure,
  updateCourseStart,
  updateCourseSuccess,
  updateCourseFailure,
  deleteCourseStart,
  deleteCourseSuccess,
  deleteCourseFailure,
  setFilters,
  clearError
} = courseSlice.actions;

export default courseSlice.reducer;