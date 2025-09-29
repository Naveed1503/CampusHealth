import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';
import { clearAllStorage } from './utils/storageUtils';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ChatbotPage from './pages/ChatbotPage';
import ScreeningPage from './pages/ScreeningPage';
import AppointmentsPage from './pages/AppointmentsPage';
import ResourcesPage from './pages/ResourcesPage';
import ResourceDetailPage from './pages/ResourceDetailPage';
import ForumPage from './pages/ForumPage';
import ForumPostPage from './pages/ForumPostPage';
import ProfilePage from './pages/ProfilePage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminResourcesPage from './pages/admin/AdminResourcesPage';
import AdminForumPage from './pages/admin/AdminForumPage';

// Counselor Pages
import SurveysPage from './pages/counselor/SurveysPage';
import SurveyResultsPage from './pages/counselor/SurveyResultsPage';
import SurveyTakePage from './pages/SurveyTakePage';
import CreateSurveyPage from './pages/CreateSurveyPage';
import AnalyzeSurveyPage from './pages/AnalyzeSurveyPage';

import NotFoundPage from './pages/NotFoundPage';

function App() {
  useEffect(() => {
    clearAllStorage();

    if ('caches' in window) {
      caches.keys().then(names => names.forEach(name => caches.delete(name)));
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        registrations.forEach(registration => registration.unregister());
      });
    }

    console.log('Application started with clean state - all data cleared');
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="App min-h-screen bg-neutral-50">
            <React.Suspense fallback={<LoadingSpinner />}>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                {/* Protected routes */}
                <Route
                  path="/app"
                  element={
                    <ProtectedRoute>
                      <Layout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate to="/app/dashboard" replace />} />
                  <Route path="dashboard" element={<DashboardPage />} />
                  <Route path="chatbot" element={<ChatbotPage />} />
                  <Route path="screening" element={<ScreeningPage />} />
                  <Route path="appointments" element={<AppointmentsPage />} />
                  <Route path="resources" element={<ResourcesPage />} />
                  <Route path="resources/:id" element={<ResourceDetailPage />} />
                  <Route path="forum" element={<ForumPage />} />
                  <Route path="forum/posts/:id" element={<ForumPostPage />} />
                  <Route path="profile" element={<ProfilePage />} />

                  {/* Activities */}
                  <Route path="activities" element={<SurveyTakePage />} />

                  {/* New pages for counselors */}
                  <Route
                    path="activities/create"
                    element={
                      <ProtectedRoute requiredRole="counselor">
                        <CreateSurveyPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="activities/analyze"
                    element={
                      <ProtectedRoute requiredRole="counselor">
                        <AnalyzeSurveyPage />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="activities-list"
                    element={
                      <ProtectedRoute requiredRole="counselor">
                        <SurveysPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="activities/:id/results"
                    element={
                      <ProtectedRoute requiredRole="counselor">
                        <SurveyResultsPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin routes */}
                  <Route path="admin" element={<Navigate to="/app/admin/dashboard" replace />} />
                  <Route path="admin/dashboard" element={<AdminDashboardPage />} />
                  <Route path="admin/users" element={<AdminUsersPage />} />
                  <Route path="admin/analytics" element={<AdminAnalyticsPage />} />
                  <Route path="admin/resources" element={<AdminResourcesPage />} />
                  <Route path="admin/forum" element={<AdminForumPage />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </React.Suspense>
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
