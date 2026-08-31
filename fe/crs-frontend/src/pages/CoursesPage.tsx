// path: crs-frontend/src/pages/CoursesPage.tsx
// purpose: trang xem danh sach mon hoc cong khai, chuyen tu App.tsx cua Buoi 6 sang,
// KHONG co Form Them/Sua/Xoa (danh cho ca ADMIN va STUDENT xem)

import React, { useState, useCallback } from 'react';
import { Card, Typography, Space, Button } from 'antd';
import { ReadOutlined, ReloadOutlined } from '@ant-design/icons';
import { useCourses } from '../features/courses/hooks/useCourses';
import CourseTable from '../features/courses/components/CourseTable';
import { SearchBox, Pagination } from '../components/shared';

const { Title, Text } = Typography;

export default function CoursesPage() {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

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
              Danh sách môn học
            </Title>
            <Text style={{ color: '#64748b' }}>
              Tra cứu thông tin môn học, số tín chỉ và tình trạng chỗ trống theo thời gian thực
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

        {/* Toolbar: Search Box */}
        <div style={{ marginBottom: 20 }}>
          <SearchBox onSearch={handleSearch} placeholder="Nhập tên môn học cần tìm..." />
        </div>

        {/* Table Data - Cong khai khong truyen onEdit, onDelete -> khong co cot Thao tac */}
        <CourseTable
          courses={courses}
          state={state}
          errorMessage={errorMessage}
          onRetry={refetch}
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