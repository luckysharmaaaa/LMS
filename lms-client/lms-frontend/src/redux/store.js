/**
 * Redux Store Configuration
 * Centralizes Redux store setup
 * @module redux/store
 */

import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import courseReducer from './slices/courseSlice';
import categoryReducer from './slices/categorySlice';
import lessonReducer from './slices/lessonSlice';
import quizReducer from './slices/quizSlice';

// Persist config for auth
const authPersistConfig = {
  key: 'auth',
  storage,
  blacklist: ['loading', 'error']
};

const persistedAuthReducer = persistReducer(
  authPersistConfig,
  authReducer
);

// Create store
const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    ui: uiReducer,
    course: courseReducer,
    category: categoryReducer,
    lesson: lessonReducer,
    quiz: quizReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST']
      }
    })
});

export const persistor = persistStore(store);

export default store;