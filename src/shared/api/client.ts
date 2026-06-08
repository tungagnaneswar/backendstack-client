import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// We use a relative path here so that the browser sends requests to the Next.js frontend (Vercel).
// Next.js will then proxy the request to the Render backend via the rewrites in next.config.ts.
const baseURL = '/api';

export const apiClient = axios.create({
    baseURL,
    withCredentials: true, // Crucial for sending/receiving HttpOnly cookies (refresh token)
    headers: {
        'Content-Type': 'application/json',
    },
});

// In-memory access token storage
let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

export const getAccessToken = () => accessToken;

// Request interceptor to attach access token
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        if (accessToken && config.headers) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Variables for handling multiple concurrent requests during refresh
let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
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

        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
            if (isRefreshing) {
                // If currently refreshing, queue the request
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(token => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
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
                const refreshResponse = await axios.post<{ data: { accessToken: string } }>(
                    `${baseURL}/auth/refresh`,
                    {},
                    { withCredentials: true }
                );

                const newAccessToken = refreshResponse.data.data.accessToken;
                setAccessToken(newAccessToken);

                processQueue(null, newAccessToken);

                // Retry original request
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return apiClient(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                
                // Clear state on failed refresh
                setAccessToken(null);
                
                // Only redirect if we're running in the browser and not already on auth pages
                if (typeof window !== 'undefined') {
                    const publicPaths = ['/login', '/register', '/'];
                    if (!publicPaths.includes(window.location.pathname)) {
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
