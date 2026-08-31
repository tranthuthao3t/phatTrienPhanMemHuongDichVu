// path: crs-frontend/src/components/SearchBox.tsx 
// purpose: o nhap tim kiem mon hoc dung Ant Design Input co debounce de tranh goi API lien tuc
import { useState, useEffect, useRef } from 'react'; 
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

export interface SearchBoxProps { 
  onSearch: (keyword: string) => void; 
  placeholder?: string; 
  darkMode?: boolean;
  defaultValue?: string;
} 

export default function SearchBox({ onSearch, placeholder, defaultValue = '' }: SearchBoxProps) { 
  const [inputValue, setInputValue] = useState(defaultValue); 
  const isFirstRender = useRef(true);
  const onSearchRef = useRef(onSearch);

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  useEffect(() => { 
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => { 
      onSearchRef.current(inputValue.trim()); 
    }, 400); 

    return () => clearTimeout(timer); // huy timer cu moi lan inputValue thay doi 
  }, [inputValue]); 

  return ( 
    <Input 
      prefix={<SearchOutlined style={{ color: '#94a3b8', marginRight: 4 }} />}
      allowClear
      value={inputValue} 
      onChange={(e) => setInputValue(e.target.value)} 
      placeholder={placeholder ?? 'Tìm kiếm theo tên môn học...'} 
      size="large"
      style={{ 
        maxWidth: 420, 
        borderRadius: 8,
      }} 
    /> 
  ); 
}

