import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Lesson from './pages/Lesson';
import LessonList from './pages/LessonList';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import AudioTest from './components/AudioTest';
import UILibWiki from './pages/ui-lib-wiki/index.tsx';

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes - no need to login */}
      <Route path="/" element={<Home />} />
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } 
      />
      
      {/* Protected routes - need to login */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/lessons/:level" 
        element={
          <ProtectedRoute>
            <LessonList />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/lesson/:level/:lessonId" 
        element={
          <ProtectedRoute>
            <Lesson />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/audio-test" 
        element={
          <ProtectedRoute>
            <AudioTest />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ui-lib" 
        element={
          <ProtectedRoute>
            <UILibWiki />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <AppRoutes />
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

