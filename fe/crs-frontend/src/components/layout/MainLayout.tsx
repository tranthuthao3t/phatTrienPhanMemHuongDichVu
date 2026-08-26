// path: crs-frontend/src/components/layout/MainLayout.tsx
// purpose: MainLayout master dung de ke thua cho tat ca man hinh sau nay

import React, { useState } from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import AppHeader from './AppHeader';
import AppSidebar from './AppSidebar';
import AppFooter from './AppFooter';

const { Content } = Layout;

interface MainLayoutProps {
  children?: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#0b0f19' }}>
      <AppSidebar collapsed={collapsed} />
      <Layout style={{ background: '#0b0f19' }}>
        <AppHeader collapsed={collapsed} onToggleCollapse={toggleCollapse} />
        <Content
          style={{
            margin: '24px 24px 0',
            overflow: 'initial',
            minHeight: 'calc(100vh - 64px - 70px)',
          }}
        >
          <div className="animate-fade-in">
            {children || <Outlet />}
          </div>
        </Content>
        <AppFooter />
      </Layout>
    </Layout>
  );
}
