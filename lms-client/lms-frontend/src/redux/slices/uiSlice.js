/**
 * UI Redux Slice
 * Manages UI state
 * @module redux/slices/uiSlice
 */

import { createSlice } from '@reduxjs/toolkit';
import { THEMES } from '@/utils/constants';

const initialState = {
  theme: localStorage.getItem('lms_theme') || THEMES.DARK,
  sidebarOpen: true,
  notifications: [],
  loading: false
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
      localStorage.setItem('lms_theme', state.theme);
    },

    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('lms_theme', action.payload);
    },

    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },

    addNotification: (state, action) => {
      state.notifications.push(action.payload);
    },

    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (notif) => notif.id !== action.payload
      );
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const {
  toggleTheme,
  setTheme,
  toggleSidebar,
  setSidebarOpen,
  addNotification,
  removeNotification,
  setLoading
} = uiSlice.actions;

export default uiSlice.reducer;