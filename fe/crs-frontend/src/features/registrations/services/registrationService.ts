// path: crs-frontend/src/features/registrations/services/registrationService.ts
// purpose: Cac ham API tuong tac voi registration-service qua API Gateway

import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import type { Registration } from '../../../types/registration';

export const registrationService = {
  /** Lay danh sach dang ky cua sinh vien hien tai */
  getMyRegistrations: () => {
    return axiosClient.get<Registration[]>(API_ENDPOINTS.MY_REGISTRATIONS);
  },

  /** Dang ky mon hoc */
  registerCourse: (courseId: number) => {
    return axiosClient.post<Registration>(API_ENDPOINTS.REGISTRATIONS, { courseId });
  },

  /** Huy dang ky mon hoc */
  cancelRegistration: (id: number | string) => {
    return axiosClient.delete(API_ENDPOINTS.CANCEL_REGISTRATION(id));
  },
};

export default registrationService;
