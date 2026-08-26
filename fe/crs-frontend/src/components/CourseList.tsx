// path: crs-frontend/src/components/CourseList.tsx 
// purpose: hien thi danh sach mon hoc, su dung CustomTable generic tu Ant Design
// xu ly du 4 trang thai Loading/Success/Empty/Error

import type { Course } from '../types/course'; 
import type { LoadState } from '../api/useCourses'; 
import { CustomTable } from './shared';
import type { ColumnsType } from 'antd/es/table';
import { Tag } from 'antd';
import { BookOutlined } from '@ant-design/icons';

interface CourseListProps { 
  courses: Course[]; 
  state: LoadState; 
  errorMessage: string; 
  onRetry: () => void; 
} 

export default function CourseList({ courses, state, errorMessage, onRetry }: CourseListProps) { 
  const columns: ColumnsType<Course> = [
    {
      title: 'Mã môn',
      dataIndex: 'id',
      key: 'id',
      width: 90,
      align: 'center',
      render: (id: number) => <span style={{ color: '#94a3b8', fontFamily: 'monospace' }}>#{id}</span>,
    },
    {
      title: 'Tên môn học',
      dataIndex: 'tenMonHoc',
      key: 'tenMonHoc',
      render: (text: string) => (
        <span style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <BookOutlined style={{ color: '#6366f1' }} />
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
      render: (credits: number) => <Tag color="blue">{credits} TC</Tag>,
    },
    {
      title: 'Số chỗ còn lại',
      key: 'soChoConLai',
      width: 180,
      align: 'center',
      render: (_: any, record: Course) => {
        const isFull = record.soChoConLai === 0;
        return (
          <Tag color={isFull ? 'error' : 'success'} style={{ padding: '2px 10px', fontSize: 13 }}>
            {record.soChoConLai} / {record.soChoToiDa} chỗ
          </Tag>
        );
      },
    },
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
