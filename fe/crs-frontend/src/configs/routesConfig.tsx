// path: crs-frontend/src/configs/routesConfig.tsx
// purpose: Cau hinh toan bo he thong Routing cua CRS ung dung React Router v6/v7

import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout, AuthLayout } from '../components/layout';
import { CourseListPage } from '../features/courses';
import { RegistrationListPage } from '../features/registrations';
import { LoginPage } from '../features/auth';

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
        element: <CourseListPage />,
      },
      {
        path: 'registrations',
        element: <RegistrationListPage />,
      },
      {
        path: 'my-registrations',
        element: <RegistrationListPage />,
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
        element: <Navigate to="/auth/login" replace />,
      },
    ],
  },
  {
    path: '/login',
    element: <Navigate to="/auth/login" replace />,
  },
  {
    path: '*',
    element: <Navigate to="/courses" replace />,
  },
]);

export default router;
