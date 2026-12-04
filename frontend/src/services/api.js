import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('blog_cms_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercept responses for global error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If unauthorized and we're in admin area, clear token
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('blog_cms_token');
        localStorage.removeItem('blog_cms_user');
        window.location.href = '/admin/login';
      }
    }
    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const authService = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  getMe: () => api.get('/api/auth/me'),
};

export const postService = {
  // Public
  getPosts: (params) => api.get('/api/posts', { params }),
  getFeatured: (limit = 4) => api.get('/api/posts/featured', { params: { limit } }),
  getPopular: (limit = 5) => api.get('/api/posts/popular', { params: { limit } }),
  getBySlug: (slug) => api.get(`/api/posts/${slug}`),
  getRelated: (slug) => api.get(`/api/posts/${slug}/related`),
  getNavigation: (slug) => api.get(`/api/posts/${slug}/navigation`),

  // Admin
  getAdminPosts: (params) => api.get('/api/admin/posts', { params }),
  getAdminPostById: (id) => api.get(`/api/admin/posts/${id}`),
  createPost: (data) => api.post('/api/admin/posts', data),
  updatePost: (id, data) => api.put(`/api/admin/posts/${id}`, data),
  deletePost: (id) => api.delete(`/api/admin/posts/${id}`),
  getDashboardStats: () => api.get('/api/admin/posts/stats'),
};

export const categoryService = {
  getCategories: () => api.get('/api/categories'),
  getCategoryPosts: (slug, params) => api.get(`/api/categories/${slug}/posts`, { params }),
  createCategory: (data) => api.post('/api/admin/categories', data),
  updateCategory: (id, data) => api.put(`/api/admin/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/api/admin/categories/${id}`),
};

export const tagService = {
  getTags: () => api.get('/api/tags'),
  createTag: (data) => api.post('/api/admin/tags', data),
  updateTag: (id, data) => api.put(`/api/admin/tags/${id}`, data),
  deleteTag: (id) => api.delete(`/api/admin/tags/${id}`),
};

export const authorService = {
  getAuthors: () => api.get('/api/authors'),
  getAuthorBySlug: (slug, params) => api.get(`/api/authors/${slug}`, { params }),
  createAuthor: (data) => api.post('/api/admin/authors', data),
  updateAuthor: (id, data) => api.put(`/api/admin/authors/${id}`, data),
  deleteAuthor: (id) => api.delete(`/api/admin/authors/${id}`),
};

export const uploadService = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/api/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
