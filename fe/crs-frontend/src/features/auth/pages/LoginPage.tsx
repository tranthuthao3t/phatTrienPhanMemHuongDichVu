// path: crs-frontend/src/features/auth/pages/LoginPage.tsx
// purpose: Man hinh Dang nhap dung Ant Design Form

import React, { useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import type { LoginRequest } from '../../../types/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const onFinish = async (values: LoginRequest) => {
    setLoading(true);
    setErrorMessage('');
    try {
      await authService.login(values);
      navigate('/courses');
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.message || 'Đăng nhập thất bại. Kiểm tra lại thông tin.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {errorMessage && (
        <Alert
          type="error"
          showIcon
          message={errorMessage}
          style={{ marginBottom: 16, borderRadius: 8 }}
        />
      )}

      <Form
        name="login_form"
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ username: '', password: '' }}
      >
        <Form.Item
          label={<span style={{ color: '#94a3b8' }}>Tên đăng nhập / MSSV</span>}
          name="username"
          rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
        >
          <Input
            prefix={<UserOutlined style={{ color: '#94a3b8' }} />}
            placeholder="Ví dụ: SV001"
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ color: '#94a3b8' }}>Mật khẩu</span>}
          name="password"
          rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
            placeholder="Nhập mật khẩu"
            size="large"
          />
        </Form.Item>

        <Form.Item style={{ marginTop: 24 }}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            style={{ borderRadius: 8 }}
          >
            Đăng nhập
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
