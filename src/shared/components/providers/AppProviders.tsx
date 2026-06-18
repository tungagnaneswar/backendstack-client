'use client';

import React from 'react';
import { AuthProvider } from '@/shared/context/AuthContext';
import { UserProvider } from '@/shared/context/UserContext';
import { ThemeProvider } from '@/shared/context/ThemeContext';

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <AuthProvider>
                <UserProvider>
                    {children}
                </UserProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
