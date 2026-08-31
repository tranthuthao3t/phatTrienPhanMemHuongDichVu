// path: crs-frontend/src/components/layout/AppSidebar.tsx
// purpose: Sidebar dieu huong voi Menu Ant Design, tu dong highlight theo duong dan route

import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import type { MenuProps } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ReadOutlined,
  FormOutlined,
  HistoryOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';

const { Sider } = Layout;
const { Title } = Typography;

interface AppSidebarProps {
  collapsed: boolean;
}

export default function AppSidebar({ collapsed }: AppSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const menuItems: MenuProps['items'] = [
    {
      key: '/courses',
      icon: <ReadOutlined style={{ fontSize: 16 }} />,
      label: 'Danh sách môn học',
    },
    ...(isAuthenticated && user?.role === 'ADMIN'
      ? [
          {
            key: '/admin/courses',
            icon: <SettingOutlined style={{ fontSize: 16 }} />,
            label: 'Quản trị môn học',
          },
        ]
      : []),
    ...(isAuthenticated && user?.role === 'STUDENT'
      ? [
          {
            key: '/register-course',
            icon: <FormOutlined style={{ fontSize: 16 }} />,
            label: 'Đăng ký học phần',
          },
          {
            key: '/my-registrations',
            icon: <HistoryOutlined style={{ fontSize: 16 }} />,
            label: 'Học phần đã đăng ký',
          },
        ]
      : []),
  ];

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
  };

  // Lay active key phu hop nhat voi pathname hien tai
  const selectedKey = location.pathname === '/' ? '/courses' : location.pathname;

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={240}
      style={{
        background: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        height: '100vh',
        position: 'sticky',
        top: 0,
        left: 0,
        zIndex: 20,
        boxShadow: '1px 0 6px 0 rgba(0, 0, 0, 0.03)',
      }}
    >
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 12,
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #4f46e5, #0284c7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: 16,
          }}
        >
          CRS
        </div>
        {!collapsed && (
          <Title level={4} style={{ margin: 0, color: '#0f172a', fontSize: 16, whiteSpace: 'nowrap' }}>
            CRS Portal
          </Title>
        )}
      </div>

      <div style={{ padding: '16px 8px' }}>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ background: 'transparent', borderRight: 'none' }}
        />
      </div>
    </Sider>
  );
}
