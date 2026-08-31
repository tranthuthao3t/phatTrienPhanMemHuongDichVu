// path: crs-frontend/src/pages/MyRegistrationsPage.tsx
// purpose: trang Mon hoc da dang ky dong bo UI Layout, ho tro API Composition ghep ten mon va huy dang ky
import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { Card, Typography, Space, Button, Tag, Popconfirm, Badge } from 'antd';
import { HistoryOutlined, ReloadOutlined, DeleteOutlined, BookOutlined } from '@ant-design/icons';
import { getMyRegistrations, cancelRegistration } from '../api/registrationApi';
import { getCourseById } from '../api/courseApi';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';
import { CustomTable } from '../components/shared';
import type { ColumnsType } from 'antd/es/table';
import type { Registration } from '../types/registration';
import type { Course } from '../types/course';
import type { ApiErrorResponse } from '../types/apiError';
import type { LoadState } from '../api/useCourses';

const { Title, Text } = Typography;

interface RegistrationRow extends Registration {
  courseName: string;
  courseCredits?: number;
}

export default function MyRegistrationsPage() {
  const [rows, setRows] = useState<RegistrationRow[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [cancellingId, setCancellingId] = useState<number | null>(null);
  const { toast, showToast, clearToast } = useToast();

  const loadData = useCallback(async () => {
    setState('loading');
    setErrorMessage('');
    try {
      const res = await getMyRegistrations();
      const activeRegistrations = (res.data || []).filter(
        (r) => r.trangThai === 'DA_DANG_KY'
      );

      // Ghep ten mon hoc cho tung dong bang Promise.all song song
      const enriched: RegistrationRow[] = await Promise.all(
        activeRegistrations.map(async (reg) => {
          try {
            const courseRes = await getCourseById(reg.courseId);
            const courseData = courseRes.data as Course;
            return {
              ...reg,
              courseName: courseData.tenMonHoc,
              courseCredits: courseData.soTinChi,
            };
          } catch {
            return {
              ...reg,
              courseName: `Môn học #${reg.courseId} (Không tìm thấy thông tin)`,
            };
          }
        })
      );

      setRows(enriched);
      setState(enriched.length === 0 ? 'empty' : 'success');
    } catch (err) {
      let message = 'Không thể tải danh sách đăng ký học phần.';
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
        message = err.response.data.message;
      }
      setErrorMessage(message);
      setState('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCancel = async (row: RegistrationRow) => {
    setCancellingId(row.id);
    try {
      await cancelRegistration(row.id);
      showToast(`Đã huỷ đăng ký môn "${row.courseName}"`, 'success');
      loadData(); // Tai lai danh sach sau khi huy thanh cong
    } catch (err) {
      let message = 'Huỷ đăng ký không thành công.';
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
        message = err.response.data.message;
      }
      showToast(message, 'error');
    } finally {
      setCancellingId(null);
    }
  };

  const columns: ColumnsType<RegistrationRow> = [
    {
      title: 'Mã ĐK',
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
      dataIndex: 'courseName',
      key: 'courseName',
      render: (text: string, record: RegistrationRow) => (
        <Space size="middle">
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
          {record.courseCredits && (
            <Tag color="blue" style={{ borderRadius: 6, fontWeight: 600, padding: '1px 8px' }}>
              {record.courseCredits} TC
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: 'Mã môn',
      dataIndex: 'courseId',
      key: 'courseId',
      width: 100,
      align: 'center',
      render: (courseId: number) => (
        <Tag style={{ borderRadius: 6, fontWeight: 500 }}>
          #{courseId}
        </Tag>
      ),
    },
    {
      title: 'Thời gian đăng ký',
      dataIndex: 'ngayDangKy',
      key: 'ngayDangKy',
      width: 200,
      render: (date: string) =>
        date ? (
          <span style={{ color: '#334155' }}>
            {new Date(date).toLocaleString('vi-VN')}
          </span>
        ) : (
          '—'
        ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 140,
      align: 'center',
      render: (status: string) => (
        <Tag
          color="success"
          style={{ padding: '2px 10px', fontSize: 13, borderRadius: 6, fontWeight: 500 }}
        >
          {status === 'DA_DANG_KY' ? 'ĐÃ ĐĂNG KÝ' : status}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 140,
      align: 'center',
      render: (_: any, record: RegistrationRow) => (
        <Popconfirm
          title="Huỷ đăng ký môn học"
          description={`Bạn có chắc chắn muốn huỷ đăng ký môn "${record.courseName}"?`}
          onConfirm={() => handleCancel(record)}
          okText="Huỷ đăng ký"
          cancelText="Đóng"
          okButtonProps={{ danger: true }}
        >
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            loading={cancellingId === record.id}
            disabled={cancellingId === record.id}
            style={{ borderRadius: 6, fontWeight: 500 }}
          >
            {cancellingId === record.id ? 'Đang huỷ...' : 'Huỷ đăng ký'}
          </Button>
        </Popconfirm>
      ),
    },
  ];

  const totalCredits = rows.reduce((sum, r) => sum + (r.courseCredits || 0), 0);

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
              <HistoryOutlined style={{ color: '#4f46e5' }} />
              Môn học đã đăng ký
            </Title>
            <Text style={{ color: '#64748b' }}>
              Danh sách các học phần bạn đã đăng ký thành công trong học kỳ
            </Text>
          </Space>

          <Space size="middle">
            {rows.length > 0 && (
              <Tag color="purple" style={{ padding: '4px 12px', fontSize: 13, borderRadius: 8 }}>
                Tổng số tín chỉ: <strong>{totalCredits} TC</strong> ({rows.length} môn)
              </Tag>
            )}
            <Button
              icon={<ReloadOutlined />}
              onClick={loadData}
              style={{ borderRadius: 8 }}
            >
              Làm mới
            </Button>
          </Space>
        </div>

        <CustomTable<RegistrationRow>
          data={rows}
          columns={columns}
          state={state}
          errorMessage={errorMessage}
          onRetry={loadData}
          pagination={false}
          emptyText="Bạn chưa đăng ký môn học nào."
        />

        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={clearToast} />
        )}
      </Card>
    </div>
  );
}
