/**
 * Layout Component
 * Main dashboard layout wrapper
 * @component
 */

import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children, breadcrumb = null }) => {
  return (
    <div className="min-h-screen bg-secondary-900 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-0">
        {/* Header */}
        <Header />

        {/* Breadcrumb */}
        {breadcrumb && breadcrumb}

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;