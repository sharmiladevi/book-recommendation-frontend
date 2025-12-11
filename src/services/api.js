import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout for LLM calls
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API Service Methods
const apiService = {
  // Health check
  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  },

  // Get book recommendations
  getRecommendations: async (childProfile) => {
    const response = await api.post('/api/v1/recommendations/generate', childProfile);
    return response.data;
  },

  // Search books
  searchBooks: async (query, filters = {}) => {
    const response = await api.get('/api/v1/books/search', {
      params: { query, ...filters },
    });
    return response.data;
  },

  // Get book by ID
  getBookById: async (bookId) => {
    const response = await api.get(`/api/v1/books/${bookId}`);
    return response.data;
  },

  // Get all books
  getAllBooks: async () => {
    const response = await api.get('/api/v1/books');
    return response.data;
  },

  // Create child profile
  createChildProfile: async (profileData) => {
    const response = await api.post('/api/v1/children/profiles', profileData);
    return response.data;
  },

  // Get child profile
  getChildProfile: async (childId) => {
    const response = await api.get(`/api/v1/children/profiles/${childId}`);
    return response.data;
  },
};

export default apiService;

