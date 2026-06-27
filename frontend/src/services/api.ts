import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000
});

// Attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(err);
  }
);

export const productApi = {
  getAll: (params?: Record<string, string>) => api.get('/products', { params }),
  getOne: (id: string) => api.get(`/products/${id}`),
  create: (data: FormData | Record<string, unknown>) => api.post('/products', data),
  update: (id: string, data: Record<string, unknown>) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  updateInventory: (id: string, delta: number) => api.patch(`/products/${id}/inventory`, { delta }),
  createPromotion: (id: string, data: Record<string, unknown>) => api.post(`/products/${id}/promotion`, data),
  removePromotion: (id: string) => api.delete(`/products/${id}/promotion`),
};

export const orderApi = {
  create: (data: Record<string, unknown>) => api.post('/orders', data),
  getAll: (params?: Record<string, string>) => api.get('/orders', { params }),
  updateStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { status }),
};

export const reviewApi = {
  create: (data: Record<string, unknown>) => api.post('/reviews', data),
  delete: (id: string) => api.delete(`/reviews/${id}`),
};

export const authApi = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.put('/auth/password', { currentPassword, newPassword }),
};

export const adminApi = {
  getStats: () => api.get('/admin/stats'),
};

export const uploadApi = {
  upload: (files: FileList | File[]) => {
    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append('images', f));
    return api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  }
};

export default api;
