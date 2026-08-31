// path: crs-frontend/src/components/layout/AppHeader.tsx
// purpose: Header component cho MainLayout voi Logo, thong tin nguoi dung va notification

import React from 'react';
import { Layout, Button, Space, Avatar, Dropdown, Typography, Badge } from 'antd';
import type { MenuProps } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../features/auth/services/authService';

const { Header } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function AppHeader({ collapsed, onToggleCollapse }: AppHeaderProps) {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const username = user?.username || 'admin';
  const role = user?.role || 'ADMIN';
  const displayName = role === 'ADMIN' ? `Quản trị viên (${username})` : `Sinh viên (${username})`;

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') {
      logout();
      authService.logout();
      navigate('/login');
    }
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Thông tin cá nhân',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      danger: true,
      label: 'Đăng xuất',
    },
  ];

  return (
    <Header
      style={{
        padding: '0 24px',
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        height: 64,
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.04)',
      }}
    >
      <Space size="middle">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleCollapse}
          style={{
            fontSize: '16px',
            width: 40,
            height: 40,
            color: '#334155',
          }}
        />
      </Space>

      <Space orientation="horizontal" size="large">
        {isAuthenticated ? (
          <>
            <Badge count={0} dot>
              <Button
                type="text"
                shape="circle"
                icon={<BellOutlined style={{ fontSize: 18, color: '#64748b' }} />}
              />
            </Badge>

            <Dropdown menu={{ items: userMenuItems, onClick: handleMenuClick }} placement="bottomRight" arrow>
              <Space style={{ cursor: 'pointer' }}>
                <Avatar style={{ backgroundColor: '#4f46e5' }} icon={<UserOutlined />} />
                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                  <Text strong style={{ color: '#0f172a', fontSize: 13 }}>
                    {displayName}
                  </Text>
                  <Text style={{ color: '#64748b', fontSize: 11 }}>
                    {role}
                  </Text>
                </div>
              </Space>
            </Dropdown>
          </>
        ) : (
          <Link to="/login">
            <Button type="primary" style={{ borderRadius: 8, background: '#4f46e5' }}>
              Đăng nhập
            </Button>
          </Link>
        )}
      </Space>
    </Header>
  );
}
