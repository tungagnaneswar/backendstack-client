'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { apiClient } from '../api/client';

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'student' | 'admin';
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: any) => Promise<void>;
    registerUser: (userData: any) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    // Initial session validation
    useEffect(() => {
        const checkAuth = async () => {
            try {
                // If there's no valid access token, the request interceptor might fail if the route isn't protected,
                // but the response interceptor will try to refresh using the HttpOnly cookie.
                const response = await apiClient.get('/auth/me');
                if (response.data?.data) {
                    setUser(response.data.data);
                } else {
                    setUser(null);
                }
            } catch (err) {
                // If it fails (e.g., no valid cookie/token), we silently fail and remain unauthenticated.
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = async (credentials: any) => {
        setIsLoading(true);
        try {
            const response = await apiClient.post('/auth/login', credentials);
            const userData = response.data?.data?.user;
            
            if (!userData) {
                throw new Error("Invalid response format received from server.");
            }

            setUser(userData);

            // Handle redirect rules
            if (pathname === '/login') {
                const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
                const redirectParam = urlParams?.get('redirect');
                if (redirectParam && redirectParam.startsWith('/')) {
                    router.push(redirectParam);
                } else {
                    router.push(userData.role === 'admin' ? '/admin' : '/dashboard');
                }
            }
        } finally {
            setIsLoading(false);
        }
    };

    const registerUser = async (userDataPayload: any) => {
        setIsLoading(true);
        try {
            const response = await apiClient.post('/auth/register', userDataPayload);
            const userData = response.data?.data?.user;
            
            if (!userData) {
                throw new Error("Invalid response format received from server.");
            }

            setUser(userData);

            if (pathname === '/register') {
                router.push('/dashboard');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        try {
            await apiClient.post('/auth/logout');
        } catch (error) {
            console.error("Logout failed on server", error);
        } finally {
            setUser(null);
            router.push('/login');
        }
    };

    const refreshUser = async () => {
        if (!user) return;
        try {
            const response = await apiClient.get('/auth/me');
            setUser(response.data.data);
        } catch (err) {
            setUser(null);
        }
    };

    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        registerUser,
        logout,
        refreshUser
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
