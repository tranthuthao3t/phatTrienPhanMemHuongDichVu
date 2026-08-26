// path: crs-frontend/src/constants/menuItems.ts
// purpose: Cau hinh danh sach menu cho Navigation Sidebar

export interface MenuItemConfig {
  key: string;
  label: string;
  icon?: string;
  path: string;
  roles?: ('STUDENT' | 'ADMIN')[];
  children?: MenuItemConfig[];
}

export const MENU_ITEMS: MenuItemConfig[] = [
  {
    key: 'courses',
    label: 'Danh sách môn học',
    path: '/courses',
  },
  {
    key: 'registrations',
    label: 'Đăng ký học phần',
    path: '/registrations',
  },
  {
    key: 'my-registrations',
    label: 'Học phần đã đăng ký',
    path: '/my-registrations',
  },
];
