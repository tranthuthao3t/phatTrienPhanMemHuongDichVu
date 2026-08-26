// path: crs-frontend/src/components/Pagination.tsx 
// purpose: dieu huong trang dung Ant Design Pagination, ho tro chuan Spring Data JPA (0-indexed)
import { Pagination as AntPagination, ConfigProvider, theme } from 'antd';

export interface PaginationProps { 
  currentPage: number; // 0-indexed (Spring Data)
  totalPages?: number; 
  totalElements?: number;
  pageSize?: number;
  onPageChange: (page: number, pageSize?: number) => void; 
  showSizeChanger?: boolean;
  pageSizeOptions?: (string | number)[];
  darkMode?: boolean;
} 

export default function Pagination({ 
  currentPage, 
  totalPages = 0, 
  totalElements,
  pageSize = 10,
  onPageChange,
  showSizeChanger = true,
  pageSizeOptions = ['5', '10', '20', '50'],
  darkMode = true,
}: PaginationProps) { 
  const total = totalElements !== undefined ? totalElements : totalPages * pageSize;

  if (total <= 0 && totalPages <= 1) return null; 

  return ( 
    <ConfigProvider
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#6366f1',
        },
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24, paddingBottom: 8 }}> 
        <AntPagination 
          current={currentPage + 1} // Chuyen 0-indexed sang 1-indexed cua Ant Design
          total={total} 
          pageSize={pageSize}
          showSizeChanger={showSizeChanger}
          pageSizeOptions={pageSizeOptions}
          showTotal={(tot, range) => `${range[0]}-${range[1]} / Tổng ${tot} môn học`}
          onChange={(page, newPageSize) => { 
            onPageChange(page - 1, newPageSize); // Chuyen ve 0-indexed cho Spring Boot
          }} 
        /> 
      </div> 
    </ConfigProvider>
  ); 
}
