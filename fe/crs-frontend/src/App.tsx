// path: crs-frontend/src/App.tsx 
// purpose: Root Component cua ung dung CRS, cau hinh Ant Design ConfigProvider va RouterProvider

import React, { useEffect } from 'react';
import { ConfigProvider, App as AntdApp } from 'antd';
import { RouterProvider } from 'react-router-dom';
import { router } from './configs/routesConfig';
import { lightThemeConfig } from './configs/themeConfig';
import { AuthProvider } from './context/AuthContext';
import { initAuthStorage } from './features/auth/services/authService';

export default function App() {
  useEffect(() => {
    // Khi chay: lay tat ca gia tri / bien user info luu vao localStorage
    initAuthStorage();
  }, []);

  return (
    <ConfigProvider theme={lightThemeConfig}>
      <AntdApp>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </AntdApp>
    </ConfigProvider>
  );
}
