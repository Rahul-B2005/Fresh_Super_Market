
import axios from 'axios';

// Axios API instance
export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fsm-token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Save login/register session
export const saveSession = ({ token, user }) => {
  if (!token || !user) {
    throw new Error('Invalid authentication response');
  }

  localStorage.setItem('fsm-token', token);
  localStorage.setItem('fsm-user', JSON.stringify(user));
};

// Get logged-in user
export const getUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem('fsm-user') || 'null'
    );
  } catch {
    return null;
  }
};

// Get authentication token
export const getToken = () => {
  return localStorage.getItem('fsm-token');
};

// Logout
export const logout = () => {
  localStorage.removeItem('fsm-token');
  localStorage.removeItem('fsm-user');
};

// Default export
export default api;
