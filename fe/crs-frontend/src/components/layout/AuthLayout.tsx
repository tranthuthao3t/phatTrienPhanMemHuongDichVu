// path: crs-frontend/src/components/layout/AuthLayout.tsx
// purpose: Layout rieng biet danh cho cac man hinh Auth (Login, Register...)

import React from 'react';
import { Layout, Card, Typography } from 'antd';
import { Outlet } from 'react-router-dom';

const { Content } = Layout;
const { Title, Text } = Typography;

interface AuthLayoutProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export default function AuthLayout({
  children,
  title = 'CRS Portal',
  subtitle = 'Đăng nhập vào Hệ Thống Đăng Ký Học Phần',
}: AuthLayoutProps) {
  return (
    <Layout
      style={{
        minHeight: '100vh',
        background: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundImage:
          'radial-gradient(circle at 50% 30%, rgba(79, 70, 229, 0.06) 0%, transparent 60%)',
      }}
    >
      <Content style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #4f46e5, #0284c7)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 22,
              marginBottom: 12,
              boxShadow: '0 4px 20px rgba(79, 70, 229, 0.3)',
            }}
          >
            CRS
          </div>
          <Title level={2} style={{ color: '#0f172a', margin: 0 }}>
            {title}
          </Title>
          <Text style={{ color: '#64748b' }}>{subtitle}</Text>
        </div>

        <Card
          className="glass-panel"
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: 16,
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
          }}
        >
          {children || <Outlet />}
        </Card>
      </Content>
    </Layout>
  );
}
