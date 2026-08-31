// path: crs-frontend/src/configs/routesConfig.tsx
// purpose: Cau hinh toan bo he thong Routing cua CRS ung dung React Router v6/v7

import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout, AuthLayout } from '../components/layout';
import ProtectedRoute from '../components/ProtectedRoute';
import CoursesPage from '../pages/CoursesPage';
import AdminCoursesPage from '../pages/AdminCoursesPage';
import RegisterCoursePage from '../pages/RegisterCoursePage';
import MyRegistrationsPage from '../pages/MyRegistrationsPage';
import { LoginPage } from '../features/auth';
import { RegistrationListPage } from '../features/registrations';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/courses" replace />,
      },
      {
        path: 'courses',
        element: <CoursesPage />,
      },
      {
        path: 'admin/courses',
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <AdminCoursesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'register-course',
        element: (
          <ProtectedRoute requiredRole="STUDENT">
            <RegisterCoursePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'registrations',
        element: (
          <ProtectedRoute requiredRole="STUDENT">
            <MyRegistrationsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'my-registrations',
        element: (
          <ProtectedRoute requiredRole="STUDENT">
            <MyRegistrationsPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        index: true,
        element: <Navigate to="/login" replace />,
      },
    ],
  },
  {
    path: '/login',
    element: (
      <AuthLayout title="CRS Portal" subtitle="Đăng nhập vào Hệ Thống Đăng Ký Học Phần">
        <LoginPage />
      </AuthLayout>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/courses" replace />,
  },
]);

export default router;
