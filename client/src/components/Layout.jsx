import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Determine current page title based on pathname
  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/dashboard':
        return 'Student Dashboard';
      case '/academics':
        return 'Academic Records Management';
      case '/placement':
        return 'Placement Preparation Tracker';
      case '/profile':
        return 'Student Profile';
      case '/admin/dashboard':
        return 'TPO Placement & Academic Overview';
      case '/admin/students':
        return 'College Student Directory';
      case '/admin/placement-ready':
        return 'Campus Placement Drive Shortlist';
      default:
        return 'Student Academic & Placement Hub';
    }
  };

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar
          title={getPageTitle(location.pathname)}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
