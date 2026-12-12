import axios from 'axios';
import Cookies from 'js-cookie';
import CryptoJS from 'crypto-js';

const BASE_URL = import.meta.env.VITE_BASE_URL;
const SECRET_KEY = import.meta.env.VITE_HMAC_SECRET_KEY;

const apiClient = axios.create({
  baseURL: `${BASE_URL}/api/v1/`,
  withCredentials: true,
});

// const refreshClient = axios.create({
//   baseURL: `${BASE_URL}/api/v1/`,
//   withCredentials: true,
// });

// Function to generate a consistent hashable string from FormData
const formDataToString = (formData) => {
  const sortedEntries = [...formData.entries()]
    .map(([key, value]) => {
      if (value instanceof File) {
        return `${key}=${value.name}`; // Use file name for consistency
      }
      return `${key}=${value}`;
    })
    .sort((a, b) => a.localeCompare(b)) // Sort for consistency
    .join('&');

  return sortedEntries;
};

apiClient.interceptors.request.use(
  async (config) => {
    if (!config.headers['skipAuth']) {
      const token = Cookies.get('accessToken');
      console.log('ttt', token);

      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    } else {
      delete config.headers['skipAuth'];
    }

    let payloadString;

    if (config.data instanceof FormData) {
      // Convert FormData to a consistent string
      payloadString = formDataToString(config.data);
    } else {
      // Convert JSON data to string
      payloadString = JSON.stringify(config.data);
    }

    // In case the payload is empty, we use an empty string (""),
    if (!payloadString) {
      payloadString = ''; // Make sure payloadString is empty for empty bodies
    }

    // Generate HMAC hash
    const hash = CryptoJS.HmacSHA256(payloadString, SECRET_KEY).toString();

    // Set headers for integrity verification
    config.headers['X-Signature'] = hash;

    return config;
  },
  (error) => Promise.reject(error)
);

let refreshPromise = null;

apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response || !originalRequest) {
      return Promise.reject(error);
    }

    if (error.response.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || '';

    // Login and refresh API should not trigger another refresh
    if (
      requestUrl.includes('/users/admin/signin') ||
      requestUrl.includes('/users/refresh-token') ||
      requestUrl.includes('/users/logout')
    ) {
      if (requestUrl.includes('/users/refresh-token')) {
        window.dispatchEvent(new Event('auth:session-expired'));
      }

      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      window.dispatchEvent(new Event('auth:session-expired'));
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshClient
          .post('/users/refresh-token', {})
          .finally(() => {
            refreshPromise = null;
          });
      }

      await refreshPromise;

      return apiClient(originalRequest);
    } catch (refreshError) {
      window.dispatchEvent(new Event('auth:session-expired'));

      return Promise.reject(refreshError);
    }
  }
);

export default apiClient;
