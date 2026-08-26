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
  CheckCircleOutlined,
  HomeOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;
const { Title } = Typography;

interface AppSidebarProps {
  collapsed: boolean;
}

export default function AppSidebar({ collapsed }: AppSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems: MenuProps['items'] = [
    {
      key: '/courses',
      icon: <ReadOutlined style={{ fontSize: 16 }} />,
      label: 'Danh sách môn học',
    },
    {
      key: '/registrations',
      icon: <FormOutlined style={{ fontSize: 16 }} />,
      label: 'Đăng ký học phần',
    },
    {
      key: '/my-registrations',
      icon: <HistoryOutlined style={{ fontSize: 16 }} />,
      label: 'Học phần đã đăng ký',
    },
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
        background: 'rgba(15, 23, 42, 0.95)',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
        height: '100vh',
        position: 'sticky',
        top: 0,
        left: 0,
        zIndex: 20,
      }}
    >
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 12,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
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
          <Title level={4} style={{ margin: 0, color: '#f8fafc', fontSize: 16, whiteSpace: 'nowrap' }}>
            CRS Portal
          </Title>
        )}
      </div>

      <div style={{ padding: '16px 8px' }}>
        <Menu
          theme="dark"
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
