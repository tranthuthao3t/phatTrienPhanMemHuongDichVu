
import axios from 'axios'; 

const axiosClient = axios.create({ 
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080', 
  headers: { 
    'Content-Type': 'application/json', 
  }, 
}); 

axiosClient.interceptors.request.use((config) => { 
  const token = localStorage.getItem('crs_token') || localStorage.getItem('crs_access_token'); 
  if (token) { 
    config.headers.Authorization = `Bearer ${token}`; 
  } 
  return config; 
}); 

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem('crs_token');
      localStorage.removeItem('crs_user');
      localStorage.removeItem('crs_access_token');
      localStorage.removeItem('userInfo');
      localStorage.removeItem('user_info');

      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;

