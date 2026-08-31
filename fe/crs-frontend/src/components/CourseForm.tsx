// path: crs-frontend/src/components/CourseForm.tsx 
// purpose: form dung chung cho Them va Sua mon hoc, validate phia client truoc khi goi API 
import React, { useState, useEffect } from 'react'; 
import type { Course, CourseFormValues } from '../types/course'; 
import { emptyCourseForm } from '../types/course'; 

export interface CourseFormProps { 
  editingCourse: Course | null; // null = dang o che do Them; co gia tri = dang Sua 
  onSubmit: (values: CourseFormValues) => Promise<void>; 
  onCancel: () => void; 
  submitting: boolean; 
  serverError: string | null; 
} 

export default function CourseForm({ 
  editingCourse, 
  onSubmit, 
  onCancel, 
  submitting, 
  serverError, 
}: CourseFormProps) { 
  const [values, setValues] = useState<CourseFormValues>(emptyCourseForm); 
  const [clientErrors, setClientErrors] = useState<Partial<CourseFormValues>>({}); 

  // Moi lan editingCourse thay doi (bam nut Sua tren 1 dong khac), mo lai du lieu vao form 
  useEffect(() => { 
    if (editingCourse) { 
      setValues({ 
        tenMonHoc: editingCourse.tenMonHoc, 
        soTinChi: String(editingCourse.soTinChi), 
        soChoToiDa: String(editingCourse.soChoToiDa), 
      }); 
    } else { 
      setValues(emptyCourseForm); 
    } 
    setClientErrors({}); 
  }, [editingCourse]); 

  const validate = (): boolean => { 
    const errors: Partial<CourseFormValues> = {}; 
    if (!values.tenMonHoc.trim()) { 
      errors.tenMonHoc = 'Tên môn học không được để trống'; 
    } 
    const soTinChi = Number(values.soTinChi); 
    if (!values.soTinChi || isNaN(soTinChi) || soTinChi <= 0) { 
      errors.soTinChi = 'Số tín chỉ phải là số lớn hơn 0'; 
    } 
    const soChoToiDa = Number(values.soChoToiDa); 
    if (!values.soChoToiDa || isNaN(soChoToiDa) || soChoToiDa <= 0) { 
      errors.soChoToiDa = 'Số chỗ tối đa phải là số lớn hơn 0'; 
    } 
    setClientErrors(errors); 
    return Object.keys(errors).length === 0; 
  }; 

  const handleSubmit = async (e: React.FormEvent) => { 
    e.preventDefault(); 
    if (!validate()) return; 
    await onSubmit(values); 
  }; 

  return ( 
    <form onSubmit={handleSubmit} style={{ paddingTop: 8 }}> 
      {serverError && ( 
        <div 
          style={{ 
            padding: '10px 14px', 
            backgroundColor: 'rgba(239, 68, 68, 0.08)', 
            border: '1px solid rgba(239, 68, 68, 0.3)', 
            borderRadius: 8, 
            color: '#dc2626', 
            marginBottom: 16, 
            fontSize: 14, 
          }} 
        > 
          {serverError} 
        </div> 
      )} 

      <div style={{ marginBottom: 16 }}> 
        <label style={{ display: 'block', marginBottom: 6, color: '#334155', fontWeight: 600, fontSize: 13 }}> 
          Tên môn học <span style={{ color: '#ef4444' }}>*</span> 
        </label> 
        <input 
          type="text" 
          value={values.tenMonHoc} 
          onChange={(e) => setValues({ ...values, tenMonHoc: e.target.value })} 
          placeholder="Ví dụ: Kiến trúc hướng dịch vụ" 
          style={{ 
            width: '100%', 
            padding: '10px 14px', 
            borderRadius: 8, 
            background: '#ffffff', 
            border: clientErrors.tenMonHoc ? '1px solid #ef4444' : '1px solid #cbd5e1', 
            color: '#0f172a', 
            outline: 'none', 
            boxSizing: 'border-box', 
            fontSize: 14, 
          }} 
        /> 
        {clientErrors.tenMonHoc && ( 
          <p style={{ color: '#ef4444', margin: '4px 0 0 0', fontSize: 12 }}>{clientErrors.tenMonHoc}</p> 
        )} 
      </div> 

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}> 
        <div> 
          <label style={{ display: 'block', marginBottom: 6, color: '#334155', fontWeight: 600, fontSize: 13 }}> 
            Số tín chỉ <span style={{ color: '#ef4444' }}>*</span> 
          </label> 
          <input 
            type="number" 
            value={values.soTinChi} 
            onChange={(e) => setValues({ ...values, soTinChi: e.target.value })} 
            placeholder="Ví dụ: 3" 
            style={{ 
              width: '100%', 
              padding: '10px 14px', 
              borderRadius: 8, 
              background: '#ffffff', 
              border: clientErrors.soTinChi ? '1px solid #ef4444' : '1px solid #cbd5e1', 
              color: '#0f172a', 
              outline: 'none', 
              boxSizing: 'border-box', 
              fontSize: 14, 
            }} 
          /> 
          {clientErrors.soTinChi && ( 
            <p style={{ color: '#ef4444', margin: '4px 0 0 0', fontSize: 12 }}>{clientErrors.soTinChi}</p> 
          )} 
        </div> 

        <div> 
          <label style={{ display: 'block', marginBottom: 6, color: '#334155', fontWeight: 600, fontSize: 13 }}> 
            Số chỗ tối đa <span style={{ color: '#ef4444' }}>*</span> 
          </label> 
          <input 
            type="number" 
            value={values.soChoToiDa} 
            onChange={(e) => setValues({ ...values, soChoToiDa: e.target.value })} 
            placeholder="Ví dụ: 50" 
            style={{ 
              width: '100%', 
              padding: '10px 14px', 
              borderRadius: 8, 
              background: '#ffffff', 
              border: clientErrors.soChoToiDa ? '1px solid #ef4444' : '1px solid #cbd5e1', 
              color: '#0f172a', 
              outline: 'none', 
              boxSizing: 'border-box', 
              fontSize: 14, 
            }} 
          /> 
          {clientErrors.soChoToiDa && ( 
            <p style={{ color: '#ef4444', margin: '4px 0 0 0', fontSize: 12 }}>{clientErrors.soChoToiDa}</p> 
          )} 
        </div> 
      </div> 

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid #f1f5f9' }}> 
        <button 
          type="button" 
          onClick={onCancel} 
          style={{ 
            padding: '9px 18px', 
            borderRadius: 8, 
            border: '1px solid #cbd5e1', 
            background: '#ffffff', 
            color: '#475569', 
            cursor: 'pointer', 
            fontWeight: 500, 
            fontSize: 14, 
          }} 
        > 
          Huỷ 
        </button> 
        <button 
          type="submit" 
          disabled={submitting} 
          style={{ 
            padding: '9px 22px', 
            borderRadius: 8, 
            border: 'none', 
            background: editingCourse ? '#4f46e5' : '#10b981', 
            color: '#ffffff', 
            cursor: submitting ? 'not-allowed' : 'pointer', 
            opacity: submitting ? 0.7 : 1, 
            fontWeight: 600, 
            fontSize: 14, 
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)', 
          }} 
        > 
          {submitting ? 'Đang lưu...' : (editingCourse ? 'Cập nhật' : 'Thêm mới')} 
        </button> 
      </div> 
    </form> 
  ); 
}



