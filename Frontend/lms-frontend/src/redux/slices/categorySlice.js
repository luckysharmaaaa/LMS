/**
 * Category Redux Slice
 * Manages category state
 * @module redux/slices/categorySlice
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
  activeCategories: [],
  loading: false,
  error: null
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    // Get Categories
    getCategoriesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getCategoriesSuccess: (state, action) => {
      state.loading = false;
      state.categories = action.payload;
      state.error = null;
    },
    getCategoriesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Get Active Categories
    getActiveCategoriesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getActiveCategoriesSuccess: (state, action) => {
      state.loading = false;
      state.activeCategories = action.payload;
      state.error = null;
    },
    getActiveCategoriesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear Error
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  getCategoriesStart,
  getCategoriesSuccess,
  getCategoriesFailure,
  getActiveCategoriesStart,
  getActiveCategoriesSuccess,
  getActiveCategoriesFailure,
  clearError
} = categorySlice.actions;

export default categorySlice.reducer;