// path: crs-frontend/src/features/courses/pages/CourseListPage.tsx
// purpose: Man hinh Danh sach mon hoc hoan chinh, ke thua tu MainLayout

import React, { useState } from 'react';
import { Card, Typography, Space, Button } from 'antd';
import { ReadOutlined, ReloadOutlined } from '@ant-design/icons';
import { useCourses } from '../hooks/useCourses';
import CourseTable from '../components/CourseTable';
import { SearchBox, Pagination } from '../../../components/shared';

const { Title, Text } = Typography;

export default function CourseListPage() {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { courses, totalPages, totalElements, state, errorMessage, refetch } = useCourses(
    keyword,
    page,
    pageSize
  );

  const handleSearch = (newKeyword: string) => {
    setKeyword(newKeyword);
    setPage(0); // Moi lan search moi, luon quay ve trang dau
  };

  const handlePageChange = (newPage: number, newPageSize?: number) => {
    setPage(newPage);
    if (newPageSize && newPageSize !== pageSize) {
      setPageSize(newPageSize);
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <Card
        className="glass-panel"
        style={{
          background: 'rgba(22, 30, 49, 0.75)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 16,
          boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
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
                color: '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <ReadOutlined style={{ color: '#6366f1' }} />
              Danh sách môn học
            </Title>
            <Text style={{ color: '#94a3b8' }}>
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

        {/* Table Data */}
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
