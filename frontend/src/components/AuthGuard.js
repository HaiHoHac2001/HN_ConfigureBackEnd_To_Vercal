import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';

const AuthGuard = ({ children, fallback = null }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner when checking authentication
  if (loading) {
    return <LoadingSpinner />;
  }

  // If user is not logged in
  if (!user) {
    // If there is fallback component, render it
    if (fallback) {
      return fallback;
    }
    
    // If there is no fallback, redirect to login page
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user is logged in, render children
  return children;
};

export default AuthGuard;
