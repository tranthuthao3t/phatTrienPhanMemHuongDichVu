// path: crs-frontend/src/constants/apiEndpoints.ts
// purpose: Danh sach endpoint goi qua API Gateway

export const API_ENDPOINTS = {
  // Course Service
  COURSES: '/api/courses',
  COURSE_BY_ID: (id: number | string) => `/api/courses/${id}`,

  // Auth Service
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',

  // Registration Service
  REGISTRATIONS: '/api/registrations',
  MY_REGISTRATIONS: '/api/registrations/my',
  CANCEL_REGISTRATION: (id: number | string) => `/api/registrations/${id}`,
} as const;
