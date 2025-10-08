import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner';
import LoginRequired from './LoginRequired';

const ProtectedRoute = ({ children, redirectTo = '/login', showLoginRequired = false }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner when checking authentication
  if (loading) {
    return <LoadingSpinner />;
  }

  // If user is not logged in
  if (!user) {
    // If you want to show the login required page instead of redirect
    if (showLoginRequired) {
      return <LoginRequired />;
    }
    
    // Save the current path to redirect back after login
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // If user is logged in, render children
  return children;
};

export default ProtectedRoute;
