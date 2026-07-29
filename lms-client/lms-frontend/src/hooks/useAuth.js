/**
 * useAuth Hook
 * Provides authentication functionality
 * @module hooks/useAuth
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { loginSuccess, logout as dispatchLogout, setUser } from '@/redux/slices/authSlice';
import { STORAGE_KEYS } from '@/utils/constants';
import * as authService from '@/services/authService';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, tokens, isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  const login = useCallback(
    async (email, password, rememberMe = false) => {
      try {
        const response = await authService.loginUser({ email, password, rememberMe });

        localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.data.accessToken);
        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, response.data.refreshToken);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));

        dispatch(loginSuccess({
          user: response.data.user,
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken
        }));

        return response.data;
      } catch (error) {
        throw error;
      }
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    dispatch(dispatchLogout());
  }, [dispatch]);

  const updateUser = useCallback(
    (updatedUser) => {
      dispatch(setUser(updatedUser));
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
    },
    [dispatch]
  );

  return {
    user,
    tokens,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    updateUser
  };
};

export default useAuth;