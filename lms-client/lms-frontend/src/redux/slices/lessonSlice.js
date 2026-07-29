/**
 * Lesson Redux Slice
 * Manages lesson state
 * @module redux/slices/lessonSlice
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentLesson: null,
  lessons: [],
  loading: false,
  error: null,
  progress: {
    completedLessons: [],
    currentPosition: 0
  }
};

const lessonSlice = createSlice({
  name: 'lesson',
  initialState,
  reducers: {
    // Get Lesson
    getLessonStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getLessonSuccess: (state, action) => {
      state.loading = false;
      state.currentLesson = action.payload;
      state.error = null;
    },
    getLessonFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Get Lessons
    getLessonsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getLessonsSuccess: (state, action) => {
      state.loading = false;
      state.lessons = action.payload;
      state.error = null;
    },
    getLessonsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Mark lesson complete
    markLessonComplete: (state, action) => {
      const lessonId = action.payload;
      if (!state.progress.completedLessons.includes(lessonId)) {
        state.progress.completedLessons.push(lessonId);
      }
    },

    // Set current position
    setCurrentPosition: (state, action) => {
      state.progress.currentPosition = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  getLessonStart,
  getLessonSuccess,
  getLessonFailure,
  getLessonsStart,
  getLessonsSuccess,
  getLessonsFailure,
  markLessonComplete,
  setCurrentPosition,
  clearError
} = lessonSlice.actions;

export default lessonSlice.reducer;