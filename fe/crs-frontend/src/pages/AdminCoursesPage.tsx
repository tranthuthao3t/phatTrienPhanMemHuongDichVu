// path: crs-frontend/src/pages/AdminCoursesPage.tsx
// purpose: rap CourseForm + CourseList/CourseTable + Pagination + SearchBox, xu ly Them/Sua/Xoa
// va dong bo lai danh sach (refetch) sau moi thao tac thanh cong (ADMIN only)

import React, { useState, useCallback } from 'react';
import { Card, Typography, Space, Button, Modal, message } from 'antd';
import { ReadOutlined, ReloadOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useCourses } from '../features/courses/hooks/useCourses';
import { courseService } from '../features/courses/services/courseService';
import CourseTable from '../features/courses/components/CourseTable';
import CourseForm from '../components/CourseForm';
import { SearchBox, Pagination } from '../components/shared';
import type { Course, CourseFormValues } from '../types/course';
import type { ApiErrorResponse } from '../types/apiError';

const { Title, Text } = Typography;

export default function AdminCoursesPage() {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  // State CRUD
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { courses, totalPages, totalElements, state, errorMessage, refetch } = useCourses(
    keyword,
    page,
    pageSize
  );

  const handleSearch = useCallback((newKeyword: string) => {
    setKeyword((prevKeyword) => {
      if (prevKeyword !== newKeyword) {
        setPage(0);
        return newKeyword;
      }
      return prevKeyword;
    });
  }, []);

  const handlePageChange = useCallback((newPage: number, newPageSize?: number) => {
    setPage(newPage);
    if (newPageSize) {
      setPageSize(newPageSize);
    }
  }, []);

  const extractErrorMessage = (err: unknown): string => {
    if (axios.isAxiosError<ApiErrorResponse>(err)) {
      const data = err.response?.data;
      if (data?.message) return data.message;
      if (data) {
        const firstFieldError = Object.values(data).find((v) => typeof v === 'string');
        if (firstFieldError) return firstFieldError as string;
      }
    }
    return 'Đã xảy ra lỗi, vui lòng thử lại.';
  };

  const handleFormSubmit = async (values: CourseFormValues) => {
    setSubmitting(true);
    setFormError(null);
    try {
      if (editingCourse) {
        await courseService.updateCourse(editingCourse.id, values);
        message.success(`Đã cập nhật môn học "${values.tenMonHoc}"`);
      } else {
        await courseService.createCourse(values);
        message.success(`Đã thêm mới môn học "${values.tenMonHoc}"`);
      }
      setEditingCourse(null);
      setIsFormVisible(false);
      refetch();
    } catch (err) {
      setFormError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setFormError(null);
    setIsFormVisible(true);
  };

  const handleCancelForm = () => {
    setEditingCourse(null);
    setFormError(null);
    setIsFormVisible(false);
  };

  const handleDelete = async (course: Course) => {
    try {
      await courseService.deleteCourse(course.id);
      message.success(`Đã xoá môn học "${course.tenMonHoc}"`);
      refetch();
    } catch (err) {
      message.error(extractErrorMessage(err));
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
        {/* Header & Page Title */}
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
              <ReadOutlined style={{ color: '#4f46e5' }} />
              Quản trị môn học (Admin)
            </Title>
            <Text style={{ color: '#64748b' }}>
              Thêm, sửa, xoá và quản lý toàn diện các môn học trong hệ thống CRS
            </Text>
          </Space>

          <Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingCourse(null);
                setFormError(null);
                setIsFormVisible(true);
              }}
              style={{
                borderRadius: 8,
                background: '#4f46e5',
              }}
            >
              Thêm môn học
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={refetch}
              style={{ borderRadius: 8 }}
            >
              Làm mới
            </Button>
          </Space>
        </div>

        {/* Modal Popup Them / Sua mon hoc */}
        <Modal
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 17, fontWeight: 600 }}>
              {editingCourse ? (
                <>
                  <EditOutlined style={{ color: '#4f46e5' }} />
                  <span>Sửa môn học: #{editingCourse.id}</span>
                </>
              ) : (
                <>
                  <PlusOutlined style={{ color: '#10b981' }} />
                  <span>Thêm môn học mới</span>
                </>
              )}
            </div>
          }
          open={isFormVisible || editingCourse !== null}
          onCancel={handleCancelForm}
          footer={null}
          destroyOnClose
          centered
          width={560}
        >
          <CourseForm
            editingCourse={editingCourse}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
            submitting={submitting}
            serverError={formError}
          />
        </Modal>

        {/* Toolbar: Search Box */}
        <div style={{ marginBottom: 20 }}>
          <SearchBox onSearch={handleSearch} placeholder="Nhập tên môn học cần tìm..." />
        </div>

        {/* Table Data - Truyen day du onEdit & onDelete -> Hien cot Thao tac */}
        <CourseTable
          courses={courses}
          state={state}
          errorMessage={errorMessage}
          onRetry={refetch}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Pagination */}
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          totalElements={totalElements}
          pageSize={pageSize}
          onPageChange={handlePageChange}
        />
      </Card>
    </div>
  );
}