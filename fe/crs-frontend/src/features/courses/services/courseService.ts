// path: crs-frontend/src/features/courses/services/courseService.ts
// purpose: Cac ham API tuong tac voi course-service qua API Gateway

import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import type { Course, PagedResponse, CourseFormValues } from '../../../types/course';

const toPayload = (values: CourseFormValues | Omit<Course, 'id' | 'soChoConLai'> | Partial<Course>) => {
  if ('soTinChi' in values && typeof values.soTinChi === 'string') {
    return {
      tenMonHoc: (values.tenMonHoc || '').trim(),
      soTinChi: Number(values.soTinChi),
      soChoToiDa: Number(values.soChoToiDa),
    };
  }
  return values;
};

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
  createCourse: (data: CourseFormValues | Omit<Course, 'id' | 'soChoConLai'>) => {
    return axiosClient.post<Course>(API_ENDPOINTS.COURSES, toPayload(data));
  },

  /** Cap nhat mon hoc (ADMIN) */
  updateCourse: (id: number | string, data: CourseFormValues | Partial<Course>) => {
    return axiosClient.put<Course>(API_ENDPOINTS.COURSE_BY_ID(id), toPayload(data));
  },

  /** Xoa mon hoc (ADMIN) */
  deleteCourse: (id: number | string) => {
    return axiosClient.delete(API_ENDPOINTS.COURSE_BY_ID(id));
  },
};

export default courseService;

