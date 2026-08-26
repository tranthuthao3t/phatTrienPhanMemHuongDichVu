// path: crs-frontend/src/App.tsx 
// purpose: Root Component cua ung dung CRS, cau hinh Ant Design ConfigProvider va RouterProvider

import React from 'react';
import { ConfigProvider, App as AntdApp } from 'antd';
import { RouterProvider } from 'react-router-dom';
import { router } from './configs/routesConfig';
import { darkThemeConfig } from './configs/themeConfig';

export default function App() {
  return (
    <ConfigProvider theme={darkThemeConfig}>
      <AntdApp>
        <RouterProvider router={router} />
      </AntdApp>
    </ConfigProvider>
  );
}
