// path: crs-frontend/src/features/courses/hooks/useCourses.ts
// purpose: Custom hook quan ly state goi GET /api/courses va 4 trang thai

import { useState, useEffect, useCallback } from 'react';
import { courseService } from '../services/courseService';
import type { Course } from '../../../types/course';
import type { ApiErrorResponse } from '../../../types/apiError';
import type { LoadState } from '../../../types/common';
import axios from 'axios';

export function useCourses(keyword: string, page: number, size = 10) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const fetchCourses = useCallback(() => {
    setState('loading');
    courseService
      .getCourses(keyword, page, size)
      .then((res) => {
        const data = res.data;
        setCourses(data.content || []);
        setTotalPages(data.totalPages || 0);
        setTotalElements(data.totalElements || 0);
        setState(data.content && data.content.length === 0 ? 'empty' : 'success');
      })
      .catch((err) => {
        let message = 'Đã xảy ra lỗi không xác định, vui lòng thử lại.';
        if (axios.isAxiosError<ApiErrorResponse>(err)) {
          if (err.response?.data?.message) {
            message = err.response.data.message;
          } else if (!err.response) {
            message = 'Không kết nối được tới hệ thống. Vui lòng thử lại sau.';
          }
        }
        setErrorMessage(message);
        setState('error');
      });
  }, [keyword, page, size]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return { courses, totalPages, totalElements, state, errorMessage, refetch: fetchCourses };
}

export default useCourses;
