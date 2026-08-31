// path: crs-frontend/src/features/auth/pages/LoginPage.tsx
// purpose: Man hinh Dang nhap dung Ant Design Form

import React, { useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { login as loginApi } from '../../../api/authApi';
import { useAuth } from '../../../context/AuthContext';
import type { LoginRequest } from '../../../types/auth';
import type { ApiErrorResponse } from '../../../types/apiError';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const onFinish = async (values: LoginRequest) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const res = await loginApi(values);
      login(res.data);
      navigate('/courses');
    } catch (err: any) {
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
        setErrorMessage(err.response.data.message);
      } else {
        setErrorMessage('Sai username hoặc password, vui lòng thử lại.');
      }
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
