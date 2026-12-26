import axios from 'axios';
import i18n from '@/src/i18n';
import { DEFAULT_LANGUAGE, MANUAL_LANGUAGE_STORAGE_KEY, normalizeLanguageCode } from '@/src/i18n/geoLanguage';

function getActiveLanguageHeader(): string {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(MANUAL_LANGUAGE_STORAGE_KEY);
      if (saved) return normalizeLanguageCode(saved);
    } catch {
      // Ignore storage access errors
    }
  }
  return normalizeLanguageCode(i18n?.language || DEFAULT_LANGUAGE);
}

const getApiBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return '/api';
  }
  return 'https://api-backend.vestinnovations.com/api';
};

const api = axios.create({
  baseURL: getApiBaseUrl(),
  withCredentials: true, // Important to send cookies
});

api.interceptors.request.use((config) => {
  const activeLang = getActiveLanguageHeader();
  config.headers = config.headers || {};
  config.headers['Accept-Language'] = activeLang;
  config.headers['X-Language'] = activeLang;
  return config;
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const requestUrl = String(originalRequest?.url || '');

    // Never attempt session token refresh on credential/auth endpoints;
    // preserve the real backend error (e.g. "Invalid credentials" or "verify your email").
    const isAuthEndpoint =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/refresh') ||
      requestUrl.includes('/auth/forgot-password') ||
      requestUrl.includes('/auth/reset-password') ||
      requestUrl.includes('/auth/verify-email') ||
      requestUrl.includes('/auth/resend-verification');

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await axios.post(
          `${getApiBaseUrl()}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        processQueue(null);
        return api(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        // Dispatch an event so AuthProvider can logout
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('auth:unauthorized'));
        }
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
