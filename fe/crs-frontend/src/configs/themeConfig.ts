// path: crs-frontend/src/configs/themeConfig.ts
// purpose: Cau hinh giao dien tong the cho Ant Design (Dark/Light mode theme tokens)

import { ThemeConfig, theme as antTheme } from 'antd';

export const darkThemeConfig: ThemeConfig = {
  algorithm: antTheme.darkAlgorithm,
  token: {
    colorPrimary: '#6366f1',
    colorInfo: '#6366f1',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#f43f5e',
    borderRadius: 8,
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    colorBgBase: '#0b0f19',
    colorBgContainer: 'rgba(22, 30, 49, 0.85)',
    colorBgElevated: '#161e31',
    colorBorder: 'rgba(255, 255, 255, 0.08)',
    colorBorderSecondary: 'rgba(255, 255, 255, 0.05)',
  },
  components: {
    Layout: {
      headerBg: 'rgba(11, 15, 25, 0.85)',
      bodyBg: '#0b0f19',
      siderBg: 'rgba(15, 23, 42, 0.95)',
    },
    Card: {
      colorBgContainer: 'rgba(22, 30, 49, 0.75)',
    },
    Table: {
      headerBg: 'rgba(30, 41, 67, 0.6)',
      rowHoverBg: 'rgba(99, 102, 241, 0.08)',
    },
  },
};

export const lightThemeConfig: ThemeConfig = {
  algorithm: antTheme.defaultAlgorithm,
  token: {
    colorPrimary: '#4f46e5',
    colorInfo: '#4f46e5',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#ef4444',
    borderRadius: 8,
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    colorBgBase: '#f8fafc',
    colorBgContainer: '#ffffff',
    colorBgElevated: '#ffffff',
    colorBorder: '#e2e8f0',
    colorBorderSecondary: '#f1f5f9',
    colorText: '#0f172a',
    colorTextSecondary: '#64748b',
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      bodyBg: '#f8fafc',
      siderBg: '#ffffff',
    },
    Card: {
      colorBgContainer: '#ffffff',
    },
    Table: {
      headerBg: '#f8fafc',
      headerColor: '#334155',
      headerSplitColor: '#e2e8f0',
      rowHoverBg: '#f8fafc',
      borderColor: '#e2e8f0',
      colorBgContainer: '#ffffff',
    },
    Menu: {
      itemColor: '#475569',
      itemHoverColor: '#4f46e5',
      itemSelectedColor: '#4f46e5',
      itemSelectedBg: '#eef2ff',
    },
  },
};

