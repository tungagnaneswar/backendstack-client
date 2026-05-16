import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://backend-production-b19f.up.railway.app/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Railway or other servers might return "message" instead of "error"
    const status = error.response?.status;
    const data = error.response?.data;
    const message = data?.error || data?.message || error.message || 'Something went wrong';
    
    console.error(`[API Error] ${status || 'Network'}: ${message}`, data);
    
    return Promise.reject(new Error(message));
  }
);

export default api;
