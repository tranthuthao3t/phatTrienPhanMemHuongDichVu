// path: crs-frontend/src/features/registrations/pages/RegistrationListPage.tsx
// purpose: Man hinh Quan ly hoc phan da dang ky (ke thua MainLayout)

import React, { useState, useEffect } from 'react';
import { Card, Typography, Space, Button, Tag } from 'antd';
import { FormOutlined, ReloadOutlined, DeleteOutlined } from '@ant-design/icons';
import { registrationService } from '../services/registrationService';
import { CustomTable } from '../../../components/shared';
import type { ColumnsType } from 'antd/es/table';
import type { Registration } from '../../../types/registration';
import type { LoadState } from '../../../types/common';
import { notify } from '../../../utils';

const { Title, Text } = Typography;

export default function RegistrationListPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  const fetchRegistrations = async () => {
    setState('loading');
    try {
      const res = await registrationService.getMyRegistrations();
      setRegistrations(res.data || []);
      setState(res.data && res.data.length === 0 ? 'empty' : 'success');
    } catch (err: any) {
      setErrorMessage('Không thể tải danh sách đăng ký học phần.');
      setState('error');
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const handleCancel = async (id: number) => {
    try {
      await registrationService.cancelRegistration(id);
      notify.success('Hủy đăng ký học phần thành công');
      fetchRegistrations();
    } catch (err: any) {
      notify.error('Hủy đăng ký thất bại');
    }
  };

  const columns: ColumnsType<Registration> = [
    {
      title: 'Mã ĐK',
      dataIndex: 'id',
      key: 'id',
      width: 90,
      align: 'center',
      render: (id: number) => <span style={{ color: '#94a3b8' }}>#{id}</span>,
    },
    {
      title: 'Mã môn học',
      dataIndex: 'courseId',
      key: 'courseId',
      width: 120,
      align: 'center',
    },
    {
      title: 'Thời gian đăng ký',
      dataIndex: 'ngayDangKy',
      key: 'ngayDangKy',
      render: (date: string) => (date ? new Date(date).toLocaleString('vi-VN') : '—'),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 140,
      align: 'center',
      render: (status: string) => (
        <Tag color={status === 'CONFIRMED' || status === 'SUCCESS' ? 'success' : 'processing'}>
          {status || 'ĐÃ ĐĂNG KÝ'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'actions',
      width: 120,
      align: 'center',
      render: (_: any, record: Registration) => (
        <Button
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => handleCancel(record.id)}
        >
          Hủy
        </Button>
      ),
    },
  ];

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
              <FormOutlined style={{ color: '#6366f1' }} />
              Học phần đã đăng ký
            </Title>
            <Text style={{ color: '#94a3b8' }}>
              Danh sách các môn học bạn đã đăng ký thành công trong học kỳ
            </Text>
          </Space>

          <Button
            icon={<ReloadOutlined />}
            onClick={fetchRegistrations}
            style={{ borderRadius: 8 }}
          >
            Làm mới
          </Button>
        </div>

        <CustomTable<Registration>
          data={registrations}
          columns={columns}
          state={state}
          errorMessage={errorMessage}
          onRetry={fetchRegistrations}
          emptyText="Bạn chưa đăng ký môn học nào."
          pagination={false}
        />
      </Card>
    </div>
  );
}
