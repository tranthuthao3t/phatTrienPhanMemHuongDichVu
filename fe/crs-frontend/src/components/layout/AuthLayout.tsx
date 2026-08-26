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
        background: '#0b0f19',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundImage:
          'radial-gradient(circle at 50% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 60%)',
      }}
    >
      <Content style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 22,
              marginBottom: 12,
              boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)',
            }}
          >
            CRS
          </div>
          <Title level={2} style={{ color: '#f8fafc', margin: 0 }}>
            {title}
          </Title>
          <Text style={{ color: '#94a3b8' }}>{subtitle}</Text>
        </div>

        <Card
          className="glass-panel"
          style={{
            background: 'rgba(22, 30, 49, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 16,
          }}
        >
          {children || <Outlet />}
        </Card>
      </Content>
    </Layout>
  );
}
