// path: crs-frontend/src/components/Navbar.tsx
// purpose: thanh dieu huong, hien thi menu khac nhau tuy theo trang thai dang nhap va role
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ display: 'flex', gap: 16, padding: '12px 24px', borderBottom: '1px solid #e2e8f0', alignItems: 'center', background: '#ffffff' }}>
      <Link to="/courses" style={{ textDecoration: 'none', color: '#4f46e5', fontWeight: 600 }}>Danh sách môn học</Link>
      {isAuthenticated && user?.role === 'ADMIN' && (
        <Link to="/admin/courses" style={{ textDecoration: 'none', color: '#334155', fontWeight: 500 }}>Quản trị môn học</Link>
      )}
      {isAuthenticated && user?.role === 'STUDENT' && (
        <>
          <Link to="/register-course" style={{ textDecoration: 'none', color: '#334155', fontWeight: 500 }}>Đăng ký học phần</Link>
          <Link to="/my-registrations" style={{ textDecoration: 'none', color: '#334155', fontWeight: 500 }}>Môn học đã đăng ký</Link>
        </>
      )}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
        {isAuthenticated ? (
          <>
            <span style={{ color: '#0f172a', fontWeight: 500 }}>
              Xin chào, {user?.username} ({user?.role})
            </span>
            <button 
              onClick={handleLogout} 
              style={{
                background: '#ef4444',
                color: '#fff',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 500
              }}
            >
              Đăng xuất
            </button>
          </>
        ) : (
          <Link to="/login" style={{ textDecoration: 'none', color: '#4f46e5', fontWeight: 600 }}>Đăng nhập</Link>
        )}
      </div>
    </nav>
  );
}