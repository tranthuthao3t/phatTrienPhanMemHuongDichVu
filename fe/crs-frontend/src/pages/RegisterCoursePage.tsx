// path: crs-frontend/src/pages/RegisterCoursePage.tsx
// purpose: trang Dang ky hoc phan hoan chinh - thay the khung trang tam cua Buoi 8
import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { Card, Typography, Space, Button } from 'antd';
import { FormOutlined, ReloadOutlined } from '@ant-design/icons';
import { useCourses } from '../api/useCourses';
import { registerCourse } from '../api/registrationApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import SearchBox from '../components/SearchBox';
import CourseList from '../components/CourseList';
import Pagination from '../components/Pagination';
import Toast from '../components/Toast';
import type { Course } from '../types/course';
import type { ApiErrorResponse } from '../types/apiError';

const { Title, Text } = Typography;

export default function RegisterCoursePage() {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [registeringId, setRegisteringId] = useState<number | null>(null);
  const { user } = useAuth();
  const { toast, showToast, clearToast } = useToast();
  const { courses, totalPages, totalElements, state, errorMessage, refetch } = useCourses(
    keyword,
    page,
    pageSize
  );

  const handleSearch = useCallback((newKeyword: string) => {
    setKeyword(newKeyword);
    setPage(0);
  }, []);

  const handlePageChange = useCallback((newPage: number, newPageSize?: number) => {
    setPage(newPage);
    if (newPageSize) {
      setPageSize(newPageSize);
    }
  }, []);

  const handleRegister = async (course: Course) => {
    if (!user) {
      showToast('Vui long dang nhap de thuc hien dang ky!', 'error');
      return;
    }
    const studentId = user.id ?? user.userId;
    if (!studentId) {
      showToast('Khong tim thay thong tin sinh vien!', 'error');
      return;
    }

    setRegisteringId(course.id);
    try {
      await registerCourse({
        studentId: studentId,
        courseId: course.id,
      });
      showToast(`Dang ky thanh cong mon "${course.tenMonHoc}"`, 'success');
      refetch(); // tai lai danh sach de cap nhat so cho con lai moi nhat
    } catch (err) {
      // LUU Y: loi co the den tu registration-service (vi du "da dang ky roi")
      // hoac lan truyen tu course-service (vi du "het cho") - Frontend KHONG can
      // phan biet nguon goc, chi can doc dung truong "message" trong JSON tra ve.
      let message = 'Dang ky khong thanh cong, vui long thu lai.';
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
        message = err.response.data.message;
      }
      showToast(message, 'error');
    } finally {
      setRegisteringId(null);
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <Card
        className="glass-panel"
        style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 24,
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <Space direction="vertical" size={4}>
            <Title
              level={2}
              style={{
                margin: 0,
                color: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <FormOutlined style={{ color: '#4f46e5' }} />
              Đăng ký học phần
            </Title>
            <Text style={{ color: '#64748b' }}>
              Chọn các học phần phù hợp và đăng ký tín chỉ trực tuyến
            </Text>
          </Space>

          <Button
            icon={<ReloadOutlined />}
            onClick={refetch}
            style={{ borderRadius: 8 }}
          >
            Làm mới
          </Button>
        </div>

        <div style={{ marginBottom: 20 }}>
          <SearchBox onSearch={handleSearch} placeholder="Nhập tên môn học cần tìm..." />
        </div>

        <div style={{ marginTop: 16 }}>
          <CourseList
            courses={courses}
            state={state}
            errorMessage={errorMessage}
            onRetry={refetch}
            onRegister={handleRegister}
            registeringId={registeringId}
          />
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          totalElements={totalElements}
          pageSize={pageSize}
          onPageChange={handlePageChange}
        />

        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={clearToast} />
        )}
      </Card>
    </div>
  );
}
