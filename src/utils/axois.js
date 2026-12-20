// import axios from 'axios';
// import Cookies from 'js-cookie';
// import CryptoJS from 'crypto-js';

// const BASE_URL = import.meta.env.VITE_BASE_URL;
// const SECRET_KEY = import.meta.env.VITE_HMAC_SECRET_KEY;

// const apiClient = axios.create({
//   baseURL: `${BASE_URL}/api/v1/`,
//   withCredentials: true,
// });

// // Generate a consistent string from FormData
// const formDataToString = (formData) => {
//   const sortedEntries = [...formData.entries()]
//     .map(([key, value]) => {
//       if (value instanceof File) {
//         return `${key}=${value.name}`;
//       }

//       return `${key}=${value}`;
//     })
//     .sort((a, b) => a.localeCompare(b))
//     .join('&');

//   return sortedEntries;
// };

// apiClient.interceptors.request.use(
//   (config) => {
//     // 1. Attach access token if available
//     if (!config.headers['skipAuth']) {
//       const token = Cookies.get('accessToken');

//       if (token) {
//         config.headers['Authorization'] = `Bearer ${token}`;
//       }
//     } else {
//       delete config.headers['skipAuth'];
//     }

//     // 2. Generate payload string consistently
//     let payloadString = '';

//     if (config.data == null) {
//       payloadString = '';
//     } else if (config.data instanceof FormData) {
//       payloadString = formDataToString(config.data);
//     } else if (
//       typeof config.data === 'object' &&
//       Object.keys(config.data).length === 0
//     ) {
//       payloadString = '';
//     } else {
//       payloadString = JSON.stringify(config.data);
//     }

//     // 3. Generate HMAC signature
//     const hash = CryptoJS.HmacSHA256(payloadString, SECRET_KEY).toString(
//       CryptoJS.enc.Hex
//     );

//     // 4. Attach signature to request
//     config.headers['X-Signature'] = hash;

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default apiClient;

import axios from 'axios';
import Cookies from 'js-cookie';
import CryptoJS from 'crypto-js';
import { persistor } from '../redux/store.js';

const BASE_URL = import.meta.env.VITE_BASE_URL;
const SECRET_KEY = import.meta.env.VITE_HMAC_SECRET_KEY;

const apiClient = axios.create({
  baseURL: `${BASE_URL}/api/v1/`,
  withCredentials: true,
});

let isLoggingOut = false;

const logoutOnUnauthorized = async () => {
  if (isLoggingOut) return;

  isLoggingOut = true;

  // Stop Redux Persist from writing old state
  persistor.pause();

  // Remove accessible authentication cookies
  Cookies.remove('accessToken', { path: '/' });
  Cookies.remove('refreshToken', { path: '/' });

  // Purge persisted Redux state
  await persistor.purge();

  // Clear remaining browser storage
  localStorage.clear();
  sessionStorage.clear();

  // Redirect to login
  window.location.replace('/login');
};

// Generate a consistent string from FormData
const formDataToString = (formData) => {
  const sortedEntries = [...formData.entries()]
    .map(([key, value]) => {
      if (value instanceof File) {
        return `${key}=${value.name}`;
      }

      return `${key}=${value}`;
    })
    .sort((a, b) => a.localeCompare(b))
    .join('&');

  return sortedEntries;
};

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Attach access token if available
    if (!config.headers['skipAuth']) {
      const token = Cookies.get('accessToken');

      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    } else {
      delete config.headers['skipAuth'];
    }

    // Generate payload string consistently
    let payloadString = '';

    if (config.data == null) {
      payloadString = '';
    } else if (config.data instanceof FormData) {
      payloadString = formDataToString(config.data);
    } else if (
      typeof config.data === 'object' &&
      Object.keys(config.data).length === 0
    ) {
      payloadString = '';
    } else {
      payloadString = JSON.stringify(config.data);
    }

    // Generate HMAC signature
    const hash = CryptoJS.HmacSHA256(payloadString, SECRET_KEY).toString(
      CryptoJS.enc.Hex
    );

    config.headers['X-Signature'] = hash;

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    if (response.status === 401 || response.data?.statusCode === 401) {
      logoutOnUnauthorized();
    }

    return response;
  },
  (error) => {
    if (
      error.response?.status === 401 ||
      error.response?.data?.statusCode === 401
    ) {
      logoutOnUnauthorized();
    }

    return Promise.reject(error);
  }
);

export default apiClient;
