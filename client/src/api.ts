import axios from 'axios';

export const api = axios.create({ baseURL: (import.meta as any).env?.VITE_API_URL || '/api' });

api.interceptors.request.use(c => {
  const t = localStorage.getItem('cc_token');
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('cc_token');
      localStorage.removeItem('cc_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
