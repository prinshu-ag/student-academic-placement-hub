import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { ProtectedRoute, PublicRoute, AdminRoute } from './components/ProtectedRoute';
import { authService } from './services/api';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Academics from './pages/Academics';
import Placement from './pages/Placement';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AdminStudents from './pages/AdminStudents';
import AdminPlacementReady from './pages/AdminPlacementReady';

// Dynamic root redirect based on stored role
const RootRedirect = () => {
  const token = authService.getStoredUser();
  const user = authService.getStoredUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/dashboard" replace />;
};

function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => { authService.restoreSession().finally(() => setReady(true)); }, []);
  if (!ready) return <p role="status">Checking session…</p>;
  return (
    <Routes>
      {/* Root path dynamic redirect */}
      <Route path="/" element={<RootRedirect />} />

      {/* Public routes for unauthenticated users */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Student Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Administrator / TPO Protected Routes */}
      <Route element={<AdminRoute />}>
        <Route element={<Layout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/placement-ready" element={<AdminPlacementReady />} />
        </Route>
      </Route>

      {/* Catch-all unknown routes */}
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}

export default App;
