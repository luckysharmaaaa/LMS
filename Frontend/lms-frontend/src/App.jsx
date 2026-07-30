/**
 * Main App Component
 * Root application component
 * @component
 */

import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import store, { persistor } from '@/redux/store';
import { ThemeProvider } from '@/contexts/ThemeContext';
import AppRoutes from '@/routes';
import Loader from '@/components/common/Loader';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loader fullScreen />} persistor={persistor}>
        <ThemeProvider>
          <Router>
            <AppRoutes />
            <Toaster
              position="top-right"
              reverseOrder={false}
              gutter={8}
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#1e293b',
                  color: '#f1f5f9',
                  border: '1px solid #334155'
                },
                success: {
                  style: {
                    background: '#22c55e',
                    color: '#fff'
                  }
                },
                error: {
                  style: {
                    background: '#ef4444',
                    color: '#fff'
                  }
                }
              }}
            />
          </Router>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;