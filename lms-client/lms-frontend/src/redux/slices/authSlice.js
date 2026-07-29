/**
 * Auth Redux Slice
 * Manages authentication state
 * @module redux/slices/authSlice
 */

import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@/utils/constants';

const initialState = {
  user: null,
  tokens: {
    accessToken: null,
    refreshToken: null
  },
  isAuthenticated: false,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Register
    registerStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    registerSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.tokens = {
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken
      };
      state.isAuthenticated = true;
      state.error = null;
    },
    registerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },

    // Login
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.tokens = {
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken
      };
      state.isAuthenticated = true;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },

    // Logout
    logout: (state) => {
      state.user = null;
      state.tokens = {
        accessToken: null,
        refreshToken: null
      };
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    },

    // Set user
    setUser: (state, action) => {
      state.user = action.payload;
    },

    // Set tokens
    setTokens: (state, action) => {
      state.tokens = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Restore auth from storage
    restoreAuth: (state, action) => {
      const { user, tokens } = action.payload;
      if (user && tokens?.accessToken) {
        state.user = user;
        state.tokens = tokens;
        state.isAuthenticated = true;
      }
    }
  }
});

export const {
  registerStart,
  registerSuccess,
  registerFailure,
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  setUser,
  setTokens,
  clearError,
  restoreAuth
} = authSlice.actions;

export default authSlice.reducer;