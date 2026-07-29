/**
 * Quiz Redux Slice
 * Manages quiz state
 * @module redux/slices/quizSlice
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentQuiz: null,
  quizzes: [],
  submissions: [],
  loading: false,
  error: null,
  currentSubmission: null
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    // Get Quiz
    getQuizStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getQuizSuccess: (state, action) => {
      state.loading = false;
      state.currentQuiz = action.payload;
      state.error = null;
    },
    getQuizFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Start Quiz
    startQuizStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    startQuizSuccess: (state, action) => {
      state.loading = false;
      state.currentSubmission = action.payload;
      state.error = null;
    },
    startQuizFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Submit Quiz
    submitQuizStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    submitQuizSuccess: (state, action) => {
      state.loading = false;
      state.currentSubmission = action.payload;
      state.submissions.push(action.payload);
      state.error = null;
    },
    submitQuizFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  getQuizStart,
  getQuizSuccess,
  getQuizFailure,
  startQuizStart,
  startQuizSuccess,
  startQuizFailure,
  submitQuizStart,
  submitQuizSuccess,
  submitQuizFailure,
  clearError
} = quizSlice.actions;

export default quizSlice.reducer;