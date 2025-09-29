import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  changePassword: (passwordData) => api.put('/auth/change-password', passwordData),
  deactivateAccount: () => api.delete('/auth/deactivate'),
};

// Chatbot API
export const chatbotAPI = {
  startSession: (context) => api.post('/chatbot/start-session', context),
  sendMessage: (data) => api.post('/chatbot/message', data),
  getSession: (sessionId) => api.get(`/chatbot/session/${sessionId}`),
  endSession: (data) => api.post('/chatbot/end-session', data),
  triggerScreening: (data) => api.post('/chatbot/trigger-screening', data),
};

// Screening API
export const screeningAPI = {
  getQuestionnaires: () => api.get('/screening/questionnaires'),
  getQuestionnaire: (type, language) => api.get(`/screening/questionnaire/${type}?language=${language}`),
  submitScreening: (data) => api.post('/screening/submit', data),
  getHistory: (params) => api.get('/screening/history', { params }),
  getResult: (id) => api.get(`/screening/result/${id}`),
};

// Appointments API
export const appointmentsAPI = {
  getCounselors: () => api.get('/appointments/counselors'),
  getAvailability: (counselorId, date) => api.get(`/appointments/counselor/${counselorId}/availability?date=${date}`),
  bookAppointment: (data) => api.post('/appointments/book', data),
  getMyAppointments: (params) => api.get('/appointments/my-appointments', { params }),
  getAppointment: (id) => api.get(`/appointments/${id}`),
  cancelAppointment: (id, data) => api.put(`/appointments/${id}/cancel`, data),
  rescheduleAppointment: (id, data) => api.put(`/appointments/${id}/reschedule`, data),
  getCounselorAppointments: (params) => api.get('/appointments/counselor/my-appointments', { params }),
  updateStatus: (id, data) => api.put(`/appointments/${id}/status`, data),
  addNotes: (id, data) => api.put(`/appointments/${id}/notes`, data),
};

// Resources API
export const resourcesAPI = {
  getResources: (params) => api.get('/resources', { params }),
  getResource: (id) => api.get(`/resources/${id}`),
  rateResource: (id, rating) => api.post(`/resources/${id}/rate`, { rating }),
  likeResource: (id) => api.post(`/resources/${id}/like`),
  shareResource: (id, platform) => api.post(`/resources/${id}/share`, { platform }),
  getCategories: () => api.get('/resources/categories/list'),
  getFeatured: (language) => api.get(`/resources/featured/list?language=${language}`),
  getTrending: (language, timeframe) => api.get(`/resources/trending/list?language=${language}&timeframe=${timeframe}`),
  createResource: (data) => api.post('/resources', data),
  updateResource: (id, data) => api.put(`/resources/${id}`, data),
  deleteResource: (id) => api.delete(`/resources/${id}`),
  getAnalytics: (timeframe) => api.get(`/resources/analytics/overview?timeframe=${timeframe}`),
};

// Forum API
export const forumAPI = {
  getPosts: (params) => api.get('/forum/posts', { params }),
  getPost: (id) => api.get(`/forum/posts/${id}`),
  createPost: (data) => api.post('/forum/posts', data),
  updatePost: (id, data) => api.put(`/forum/posts/${id}`, data),
  deletePost: (id) => api.delete(`/forum/posts/${id}`),
  likePost: (id) => api.post(`/forum/posts/${id}/like`),
  unlikePost: (id) => api.delete(`/forum/posts/${id}/like`),
  addComment: (id, data) => api.post(`/forum/posts/${id}/comments`, data),
  reportPost: (id, data) => api.post(`/forum/posts/${id}/report`, data),
  getCategories: () => api.get('/forum/categories/list'),
  getTrending: (language, timeframe) => api.get(`/forum/trending/posts?language=${language}&timeframe=${timeframe}`),
  getPendingModeration: (params) => api.get('/forum/moderation/pending', { params }),
  moderatePost: (id, data) => api.put(`/forum/posts/${id}/moderate`, data),
  getAnalytics: (timeframe) => api.get(`/forum/analytics/overview?timeframe=${timeframe}`),
};

// Admin API
export const adminAPI = {
  getDashboardOverview: (timeframe) => api.get(`/admin/dashboard/overview?timeframe=${timeframe}`),
  getUserAnalytics: (timeframe, groupBy) => api.get(`/admin/analytics/users?timeframe=${timeframe}&groupBy=${groupBy}`),
  getMentalHealthAnalytics: (timeframe) => api.get(`/admin/analytics/mental-health?timeframe=${timeframe}`),
  getEngagementAnalytics: (timeframe) => api.get(`/admin/analytics/engagement?timeframe=${timeframe}`),
  getSystemHealth: () => api.get('/admin/analytics/system-health'),
  generateReport: (params) => api.get('/admin/reports/generate', { params }),
};

export default api;
