// import axios, { AxiosInstance, AxiosError } from 'axios';
import axios, { type AxiosInstance, type AxiosError } from 'axios';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const { response } = error;
    
    if (response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (name: string, email: string, password: string) =>
    api.post('/auth/register', { name, email, password }),
  
  getMe: () =>
    api.get('/auth/me'),
  
  logout: () =>
    api.post('/auth/logout'),
  
  refreshToken: () =>
    api.post('/auth/refresh'),
};

// User API
export const userAPI = {
  getProfile: () =>
    api.get('/users/profile'),
  
  updateProfile: (data: Partial<{ name: string; bio: string; phone: string; location: string; avatar: string }>) =>
    api.put('/users/profile', data),
  
  changePassword: (currentPassword: string, newPassword: string) =>
    api.put('/users/change-password', { currentPassword, newPassword }),
  
  deleteAccount: (password: string) =>
    api.delete('/users/profile', { data: { password } }),
};

// Task API
export const taskAPI = {
  getTasks: (params?: Record<string, string | number>) =>
    api.get('/tasks', { params }),
  
  getTask: (id: string) =>
    api.get(`/tasks/${id}`),
  
  createTask: (data: Partial<{ title: string; description: string; status: string; priority: string; dueDate: string; tags: string[] }>) =>
    api.post('/tasks', data),
  
  updateTask: (id: string, data: Partial<{ title: string; description: string; status: string; priority: string; dueDate: string; tags: string[] }>) =>
    api.put(`/tasks/${id}`, data),
  
  deleteTask: (id: string) =>
    api.delete(`/tasks/${id}`),
  
  updateStatus: (id: string, status: string) =>
    api.patch(`/tasks/${id}/status`, { status }),
  
  getStats: () =>
    api.get('/tasks/stats/overview'),
  
  bulkUpdate: (ids: string[], updates: Record<string, unknown>) =>
    api.patch('/tasks/bulk/update', { ids, updates }),
  
  bulkDelete: (ids: string[]) =>
    api.delete('/tasks/bulk/delete', { data: { ids } }),
};

export default api;
