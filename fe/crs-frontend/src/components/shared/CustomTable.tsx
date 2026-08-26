// path: crs-frontend/src/components/shared/CustomTable.tsx
// purpose: Component Table Generic tuy bien tu Ant Design Table, tai su dung cho toan bo he thong.
// Ho tro day du: truyen data, column, phan trang Spring Data (0-indexed / 1-indexed), 
// 4 trang thai (loading, success, empty, error) va tu dong tich hop theme toi/sang.

import React from 'react';
import { Table, Button, Alert, Empty, ConfigProvider, theme as antTheme } from 'antd';
import type { TableProps, TablePaginationConfig } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ReloadOutlined } from '@ant-design/icons';
import type { LoadState } from '../../api/useCourses';

export interface CustomTablePaginationProps {
  /** Trang hien tai (mac dinh ho tro 0-indexed cua Spring Data JPA) */
  page?: number;
  /** So phan tu tren moi trang */
  pageSize?: number;
  /** Tong so ban ghi (totalElements) */
  total?: number;
  /** Tong so trang (neu backend chi tra totalPages) */
  totalPages?: number;
  /** Mac dinh true: tu dong convert 0-indexed tu backend sang 1-indexed cua Ant Design */
  zeroIndexed?: boolean;
  /** Callback khi nguoi dung chuyen trang hoac thay doi pageSize */
  onPageChange?: (page: number, pageSize: number) => void;
  /** Hien thi dropdown chon so luong ban ghi tren trang */
  showSizeChanger?: boolean;
  /** Cac option cho pageSize */
  pageSizeOptions?: (string | number)[];
  /** Render chu thich tong so ban ghi */
  showTotal?: (total: number, range: [number, number]) => React.ReactNode;
}

export interface CustomTableProps<T extends object> 
  extends Omit<TableProps<T>, 'dataSource' | 'columns' | 'pagination' | 'loading'> {
  /** Du lieu bang (ho tro ca alias data va dataSource) */
  data?: T[];
  dataSource?: T[];
  /** Danh sach cac cot cua bang */
  columns: ColumnsType<T>;
  /** Key dinh danh moi dong (mac dinh la 'id') */
  rowKey?: string | ((record: T) => string | number);
  
  /** Trang thai loading don gian hoac 4 trang thai toan dien */
  loading?: boolean;
  state?: LoadState;
  errorMessage?: string;
  onRetry?: () => void;
  
  /** Cau hinh phan trang (truyen false de tat phan trang) */
  pagination?: false | CustomTablePaginationProps;
  
  /** Tuy bien thong bao khi khong co du lieu */
  emptyText?: React.ReactNode;
  /** Header tieu de / toolbar cua bang */
  headerTitle?: React.ReactNode;
  /** Nut chuc nang / hanh dong phia tren bang */
  extraActions?: React.ReactNode;
  /** Bat/tat theme toi (Dark mode token) */
  darkMode?: boolean;
}

export default function CustomTable<T extends object>({
  data,
  dataSource,
  columns,
  rowKey = (record: any) => record.id ?? record.key,
  loading,
  state,
  errorMessage,
  onRetry,
  pagination,
  emptyText = 'Không tìm thấy dữ liệu phù hợp.',
  headerTitle,
  extraActions,
  darkMode = true,
  className,
  style,
  ...restProps
}: CustomTableProps<T>) {
  // Lay danh sach data tu data hoac dataSource
  const tableData = data || dataSource || [];
  
  // Tinh toan trang thai loading
  const isLoading = loading ?? (state === 'loading');

  // Cau hinh phan trang
  const renderPagination = (): TablePaginationConfig | false => {
    if (pagination === false) return false;

    const {
      page = 0,
      pageSize = 10,
      total,
      totalPages,
      zeroIndexed = true,
      onPageChange,
      showSizeChanger = true,
      pageSizeOptions = ['5', '10', '20', '50'],
      showTotal = (tot: number, range: [number, number]) => `${range[0]}-${range[1]} / Tổng ${tot} bản ghi`,
    } = pagination || {};

    const calculatedTotal =
      total !== undefined
        ? total
        : totalPages !== undefined
        ? totalPages * pageSize
        : tableData.length;

    const currentPage = zeroIndexed ? page + 1 : page;

    return {
      current: currentPage,
      pageSize: pageSize,
      total: calculatedTotal,
      showSizeChanger,
      pageSizeOptions,
      showTotal,
      onChange: (newPage, newPageSize) => {
        if (onPageChange) {
          const targetPage = zeroIndexed ? newPage - 1 : newPage;
          onPageChange(targetPage, newPageSize);
        }
      },
    };
  };

  // Neu o trang thai error
  if (state === 'error') {
    return (
      <div style={{ padding: '24px 0', textAlign: 'center' }}>
        <Alert
          type="error"
          showIcon
          message="Đã xảy ra lỗi"
          description={errorMessage || 'Không thể kết nối tới hệ thống. Vui lòng thử lại sau.'}
          action={
            onRetry && (
              <Button size="middle" danger icon={<ReloadOutlined />} onClick={onRetry}>
                Thử lại
              </Button>
            )
          }
          style={{ maxWidth: 600, margin: '0 auto', textAlign: 'left', borderRadius: 8 }}
        />
      </div>
    );
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#6366f1',
          borderRadius: 8,
          colorBgContainer: darkMode ? 'rgba(22, 30, 49, 0.75)' : '#ffffff',
          colorBorderSecondary: darkMode ? 'rgba(255, 255, 255, 0.08)' : '#f0f0f0',
        },
      }}
    >
      <div style={{ width: '100%', ...style }} className={className}>
        {(headerTitle || extraActions) && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            {headerTitle && <div style={{ fontSize: 16, fontWeight: 600 }}>{headerTitle}</div>}
            {extraActions && <div>{extraActions}</div>}
          </div>
        )}

        <Table<T>
          rowKey={rowKey}
          columns={columns}
          dataSource={tableData}
          loading={isLoading}
          pagination={renderPagination()}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={emptyText}
                style={{ margin: '32px 0' }}
              />
            ),
          }}
          bordered
          {...restProps}
        />
      </div>
    </ConfigProvider>
  );
}
