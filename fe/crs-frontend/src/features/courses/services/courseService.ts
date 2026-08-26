// path: crs-frontend/src/features/courses/services/courseService.ts
// purpose: Cac ham API tuong tac voi course-service qua API Gateway

import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import type { Course, PagedResponse } from '../../../types/course';

export const courseService = {
  /** Lay danh sach mon hoc kem tim kiem va phan trang */
  getCourses: (keyword?: string, page = 0, size = 10) => {
    return axiosClient.get<PagedResponse<Course>>(API_ENDPOINTS.COURSES, {
      params: { keyword, page, size },
    });
  },

  /** Lay chi tiet 1 mon hoc */
  getCourseById: (id: number | string) => {
    return axiosClient.get<Course>(API_ENDPOINTS.COURSE_BY_ID(id));
  },

  /** Tao mon hoc moi (ADMIN) */
  createCourse: (data: Omit<Course, 'id' | 'soChoConLai'>) => {
    return axiosClient.post<Course>(API_ENDPOINTS.COURSES, data);
  },

  /** Cap nhat mon hoc (ADMIN) */
  updateCourse: (id: number | string, data: Partial<Course>) => {
    return axiosClient.put<Course>(API_ENDPOINTS.COURSE_BY_ID(id), data);
  },

  /** Xoa mon hoc (ADMIN) */
  deleteCourse: (id: number | string) => {
    return axiosClient.delete(API_ENDPOINTS.COURSE_BY_ID(id));
  },
};

export default courseService;
