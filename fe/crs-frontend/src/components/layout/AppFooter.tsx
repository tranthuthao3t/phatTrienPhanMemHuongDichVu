// path: crs-frontend/src/components/layout/AppFooter.tsx
// purpose: Footer he thong CRS

import React from 'react';
import { Layout, Typography } from 'antd';

const { Footer } = Layout;
const { Text } = Typography;

export default function AppFooter() {
  return (
    <Footer
      style={{
        textAlign: 'center',
        background: 'transparent',
        borderTop: '1px solid #e2e8f0',
        padding: '16px 24px',
      }}
    >
      <Text style={{ color: '#64748b', fontSize: 13 }}>
        Hệ Thống Đăng Ký Học Phần (CRS) Microservices Architecture ©{new Date().getFullYear()}
      </Text>
    </Footer>
  );
}
