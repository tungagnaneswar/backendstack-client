'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../api/client';

export type Collection = 'courses' | 'lessons' | 'problems' | 'articles' | 'resources' | 'interviews' | 'quizzes';
export type Permission = Collection | 'content' | 'users' | 'analytics' | 'billing';

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'user' | 'admin' | 'superadmin';
    permissions: Permission[];
    onboardingCompleted?: boolean;
    emailVerified?: boolean;
}

interface Credentials { email: string; password: string }
interface Registration extends Credentials { name: string }
export interface RegisterResult {
    verificationRequired: boolean;
    email: string;
    message?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: Credentials) => Promise<void>;
    registerUser: (userData: Registration) => Promise<RegisterResult>;
    logout: () => Promise<void>;
    markOnboardingComplete: (accountId: string) => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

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
            } catch {
                // If it fails (e.g., no valid cookie/token), we silently fail and remain unauthenticated.
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = async (credentials: Credentials) => {
        setIsLoading(true);
        try {
            const response = await apiClient.post('/auth/login', credentials);
            const userData = response.data?.data?.user;
            
            if (!userData) {
                throw new Error("Invalid response format received from server.");
            }

            setUser(userData);
        } finally {
            setIsLoading(false);
        }
    };

    const registerUser = async (userDataPayload: Registration): Promise<RegisterResult> => {
        setIsLoading(true);
        try {
            const response = await apiClient.post('/auth/register', userDataPayload);
            const payload = response.data?.data;

            if (payload?.verificationRequired) {
                return {
                    verificationRequired: true,
                    email: payload.email || userDataPayload.email,
                    message: payload.message,
                };
            }

            const userData = payload?.user;
            if (!userData) {
                throw new Error("Invalid response format received from server.");
            }

            setUser(userData);
            return { verificationRequired: false, email: userData.email };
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
        } catch {
            setUser(null);
        }
    };

    const markOnboardingComplete = (accountId: string) => {
        setUser(current => current?.id === accountId ? { ...current, onboardingCompleted: true } : current);
    };

    const value = {
        markOnboardingComplete,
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
