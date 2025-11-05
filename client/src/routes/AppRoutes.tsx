import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { ProtectedRoute } from '../components/routing/ProtectedRoute';

const LoginPage = lazy(() => import('../pages/LoginPage'));
const DashboardPage = lazy(() => import('../pages/DashboardPage'));
const LeadsPage = lazy(() => import('../pages/LeadsPage'));
const ConversationsPage = lazy(() => import('../pages/ConversationsPage'));
const FlowBuilderPage = lazy(() => import('../pages/FlowBuilderPage'));
const SettingsPage = lazy(() => import('../pages/SettingsPage'));
const AnalyticsPage = lazy(() => import('../pages/AnalyticsPage'));

export const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />

    <Route
      element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      }
      path="/"
    />
    <Route
      element={
        <ProtectedRoute>
          <LeadsPage />
        </ProtectedRoute>
      }
      path="/leads"
    />
    <Route
      element={
        <ProtectedRoute>
          <ConversationsPage />
        </ProtectedRoute>
      }
      path="/conversations"
    />
    <Route
      element={
        <ProtectedRoute roles={["ADMIN", "SUPERVISOR", "ANALYST"]}>
          <AnalyticsPage />
        </ProtectedRoute>
      }
      path="/analytics"
    />
    <Route
      element={
        <ProtectedRoute roles={["ADMIN", "SUPERVISOR"]}>
          <FlowBuilderPage />
        </ProtectedRoute>
      }
      path="/flows"
    />
    <Route
      element={
        <ProtectedRoute roles={["ADMIN"]}>
          <SettingsPage />
        </ProtectedRoute>
      }
      path="/settings"
    />

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
