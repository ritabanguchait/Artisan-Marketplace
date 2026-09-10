import axios from 'axios';

/**
 * Pre-configured Axios instance for Artisan Marketplace
 * Pointed to Express API server with automatic JWT authorization header injection
 */
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Bearer Token if user is logged in
API.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('artisan_user');
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        if (parsed?.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (e) {
        console.error('Error parsing stored user token:', e);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Format error messages uniformly
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected network error occurred';

    // If 401 Unauthorized, dispatch event for AuthContext to catch
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('artisan_auth_expired'));
    }

    return Promise.reject(new Error(message));
  }
);

export default API;
