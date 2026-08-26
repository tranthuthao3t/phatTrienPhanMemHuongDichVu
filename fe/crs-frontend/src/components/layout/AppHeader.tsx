// path: crs-frontend/src/components/layout/AppHeader.tsx
// purpose: Header component cho MainLayout voi Logo, thong tin nguoi dung va notification

import React from 'react';
import { Layout, Button, Space, Avatar, Dropdown, Typography, Badge, Tag } from 'antd';
import type { MenuProps } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
  ApiOutlined,
} from '@ant-design/icons';

const { Header } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function AppHeader({ collapsed, onToggleCollapse }: AppHeaderProps) {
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
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        height: 64,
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
            color: '#f8fafc',
          }}
        />
        <Tag icon={<ApiOutlined />} color="processing" style={{ borderRadius: 12, padding: '2px 10px' }}>
          Gateway: :8080
        </Tag>
      </Space>

      <Space orientation="horizontal" size="large">
        <Badge count={0} dot>
          <Button
            type="text"
            shape="circle"
            icon={<BellOutlined style={{ fontSize: 18, color: '#94a3b8' }} />}
          />
        </Badge>

        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
          <Space style={{ cursor: 'pointer' }}>
            <Avatar style={{ backgroundColor: '#6366f1' }} icon={<UserOutlined />} />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
              <Text strong style={{ color: '#f8fafc', fontSize: 13 }}>
                Sinh viên CRS
              </Text>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>
                STUDENT
              </Text>
            </div>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
}
