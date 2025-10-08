import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const PublicRoute = ({ children, redirectTo = '/dashboard' }) => {
  const { user, loading } = useAuth();

  // Show loading spinner when checking authentication
  if (loading) {
    return <LoadingSpinner />;
  }

  // If user is logged in, redirect to dashboard
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  // If user is not logged in, render children (login/register page)
  return children;
};

export default PublicRoute;
