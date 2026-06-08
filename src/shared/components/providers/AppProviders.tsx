'use client';

import React from 'react';
import { AuthProvider } from '@/shared/context/AuthContext';
import { UserProvider } from '@/shared/context/UserContext';

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <UserProvider>
                {children}
            </UserProvider>
        </AuthProvider>
    );
}
