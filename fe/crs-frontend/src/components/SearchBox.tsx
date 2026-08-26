// path: crs-frontend/src/components/SearchBox.tsx 
// purpose: o nhap tim kiem mon hoc dung Ant Design Input co debounce de tranh goi API lien tuc
import { useState, useEffect } from 'react'; 
import { Input, ConfigProvider, theme } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

interface SearchBoxProps { 
  onSearch: (keyword: string) => void; 
  placeholder?: string; 
  darkMode?: boolean;
} 

export default function SearchBox({ onSearch, placeholder, darkMode = true }: SearchBoxProps) { 
  const [inputValue, setInputValue] = useState(''); 

  useEffect(() => { 
    const timer = setTimeout(() => { 
      onSearch(inputValue.trim()); 
    }, 400); 

    return () => clearTimeout(timer); // huy timer cu moi lan inputValue thay doi 
  }, [inputValue, onSearch]); 

  return ( 
    <ConfigProvider
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#6366f1',
          borderRadius: 8,
        },
      }}
    >
      <Input 
        prefix={<SearchOutlined style={{ color: '#94a3b8', marginRight: 4 }} />}
        allowClear
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)} 
        placeholder={placeholder ?? 'Tìm kiếm theo tên môn học...'} 
        size="large"
        style={{ 
          maxWidth: 420, 
        }} 
      /> 
    </ConfigProvider>
  ); 
}
