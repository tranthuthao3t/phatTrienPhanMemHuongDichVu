// path: crs-frontend/src/components/CourseList.tsx 
// purpose: bang danh sach mon hoc chuan UI dong bo voi he thong, ho tro onEdit, onDelete, onRegister
import React from 'react';
import { Tag, Button, Space, Popconfirm } from 'antd';
import { BookOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { CustomTable } from './shared';
import type { ColumnsType } from 'antd/es/table';
import type { Course } from '../types/course'; 
import type { LoadState } from '../api/useCourses'; 

export interface CourseListProps { 
  courses: Course[]; 
  state: LoadState; 
  errorMessage: string; 
  onRetry: () => void; 
  onEdit?: (course: Course) => void; 
  onDelete?: (course: Course) => void; 
  onRegister?: (course: Course) => void; 
  registeringId?: number | null; 
} 

export default function CourseList({ 
  courses, 
  state, 
  errorMessage, 
  onRetry, 
  onEdit, 
  onDelete, 
  onRegister, 
  registeringId, 
}: CourseListProps) { 
  const showActions = !!onEdit || !!onDelete || !!onRegister;

  const columns: ColumnsType<Course> = [
    {
      title: 'Mã môn',
      dataIndex: 'id',
      key: 'id',
      width: 90,
      align: 'center',
      render: (id: number) => (
        <span style={{ color: '#64748b', fontFamily: 'monospace', fontWeight: 600 }}>
          #{id}
        </span>
      ),
    },
    {
      title: 'Tên môn học',
      dataIndex: 'tenMonHoc',
      key: 'tenMonHoc',
      render: (text: string) => (
        <span
          style={{
            fontWeight: 600,
            color: '#0f172a',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <BookOutlined style={{ color: '#4f46e5', fontSize: 16 }} />
          {text}
        </span>
      ),
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'soTinChi',
      key: 'soTinChi',
      width: 120,
      align: 'center',
      render: (credits: number) => (
        <Tag color="blue" style={{ borderRadius: 6, fontWeight: 600, padding: '1px 8px' }}>
          {credits} TC
        </Tag>
      ),
    },
    {
      title: 'Số chỗ còn lại',
      key: 'soChoConLai',
      width: 180,
      align: 'center',
      render: (_: any, record: Course) => {
        const soChoConLai = Math.min(record.soChoConLai ?? 0, record.soChoToiDa ?? 0);
        const isFull = soChoConLai === 0;
        return (
          <Tag
            color={isFull ? 'error' : 'success'}
            style={{ padding: '2px 10px', fontSize: 13, borderRadius: 6, fontWeight: 500 }}
          >
            {soChoConLai} / {record.soChoToiDa} chỗ
          </Tag>
        );
      },
    },
    ...(showActions
      ? [
          {
            title: 'Thao tác',
            key: 'actions',
            width: 180,
            align: 'center' as const,
            render: (_: any, record: Course) => {
              const soChoConLai = Math.min(record.soChoConLai ?? 0, record.soChoToiDa ?? 0);
              const isFull = soChoConLai === 0;
              const isRegistering = registeringId === record.id;

              return (
                <Space size="small">
                  {onEdit && (
                    <Button
                      type="link"
                      size="small"
                      icon={<EditOutlined />}
                      onClick={() => onEdit(record)}
                      style={{ color: '#4f46e5', fontWeight: 500 }}
                    >
                      Sửa
                    </Button>
                  )}
                  {onDelete && (
                    <Popconfirm
                      title="Xoá môn học"
                      description={`Bạn có chắc muốn xoá môn "${record.tenMonHoc}" không?`}
                      onConfirm={() => onDelete(record)}
                      okText="Xoá"
                      cancelText="Huỷ"
                      okButtonProps={{ danger: true }}
                    >
                      <Button
                        type="link"
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                        style={{ fontWeight: 500 }}
                      >
                        Xoá
                      </Button>
                    </Popconfirm>
                  )}
                  {onRegister && (
                    <Button
                      type="primary"
                      size="small"
                      icon={!isRegistering && !isFull ? <CheckCircleOutlined /> : undefined}
                      onClick={() => onRegister(record)}
                      disabled={isFull || isRegistering}
                      loading={isRegistering}
                      style={{
                        borderRadius: 6,
                        fontWeight: 600,
                        backgroundColor: isFull ? undefined : '#4f46e5',
                      }}
                    >
                      {isRegistering
                        ? 'Đang đăng ký...'
                        : isFull
                        ? 'Hết chỗ'
                        : 'Đăng ký'}
                    </Button>
                  )}
                </Space>
              );
            },
          },
        ]
      : []),
  ];

  return (
    <CustomTable<Course>
      data={courses}
      columns={columns}
      state={state}
      errorMessage={errorMessage}
      onRetry={onRetry}
      pagination={false}
      emptyText="Không tìm thấy môn học nào phù hợp."
    />
  );
}
