import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// Same origin in both modes. NGINX handles production traffic, Next rewrites handle local development.
const baseURL = '/api';

export const apiClient = axios.create({
    baseURL,
    timeout: 20000,
    withCredentials: true, // Crucial for sending/receiving HttpOnly cookies (refresh token)
    headers: {
        'Content-Type': 'application/json',
    },
});

// The request interceptor was removed as it is no longer needed to attach access token headers.
// The browser will automatically send the HttpOnly 'accessToken' cookie.

// Variables for handling multiple concurrent requests during refresh
let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else if (token) {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Response interceptor to handle 401s and token refresh
apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Do not intercept 401s for unauthenticated public auth endpoints
        const publicAuthPaths = [
            '/auth/login',
            '/auth/register',
            '/auth/verify-email',
            '/auth/resend-verification',
            '/auth/forgot-password',
            '/auth/reset-password',
        ];
        if (publicAuthPaths.some(path => originalRequest?.url?.includes(path))) {
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
            if (isRefreshing) {
                // If currently refreshing, queue the request
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(() => {
                        return apiClient(originalRequest);
                    })
                    .catch(err => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                // Call refresh endpoint
                // Since apiClient has a response interceptor, we use a separate axios instance or directly use axios
                // to avoid infinite loops if refresh also returns 401.
                await axios.post(
                    `${baseURL}/auth/refresh`,
                    {},
                    { withCredentials: true, timeout: 10000 }
                );

                // Both accessToken and refreshToken are set automatically by the backend via HttpOnly cookies.
                processQueue(null, "cookie_handled");

                // Retry original request (cookies are sent automatically)
                return apiClient(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                
                // Only redirect if we're running in the browser and currently on a protected route
                if (typeof window !== 'undefined') {
                    const protectedPrefixes = ['/onboarding', '/dashboard', '/profile', '/quizzes', '/interview-prep', '/admin', '/superadmin', '/analytics', '/users', '/content'];
                    const isProtected = protectedPrefixes.some(prefix => window.location.pathname === prefix || window.location.pathname.startsWith(prefix + '/'));
                    if (isProtected) {
                        window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
                    }
                }
                
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);
