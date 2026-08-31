// path: crs-frontend/src/components/Toast.tsx
// purpose: component thong bao noi (toast) dung chung cho ca he thong, tu dong bien mat sau 3.5 giay
import React, { useEffect } from 'react';
import { CheckCircleFilled, CloseCircleFilled, CloseOutlined } from '@ant-design/icons';

export interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === 'success';

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        padding: '14px 20px',
        borderRadius: 12,
        color: '#ffffff',
        backgroundColor: isSuccess ? '#15803d' : '#b91c1c',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        minWidth: 320,
        maxWidth: 480,
        animation: 'fadeInUp 0.3s ease-out',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div style={{ fontSize: 18, display: 'flex', alignItems: 'center' }}>
        {isSuccess ? <CheckCircleFilled /> : <CloseCircleFilled />}
      </div>
      <div style={{ flex: 1, fontSize: 14, fontWeight: 500, lineHeight: 1.4 }}>
        {message}
      </div>
      <button
        onClick={onClose}
        style={{
          background: 'rgba(255, 255, 255, 0.15)',
          border: 'none',
          color: '#ffffff',
          cursor: 'pointer',
          borderRadius: '50%',
          width: 24,
          height: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)')}
      >
        <CloseOutlined style={{ fontSize: 12 }} />
      </button>
    </div>
  );
}
