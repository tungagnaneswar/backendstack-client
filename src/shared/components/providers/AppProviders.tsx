'use client';

import React from 'react';
import { LearnerSetupGate } from '@/shared/components/auth/LearnerSetupGate';
import { LearningProvider } from "@/shared/context/LearningContext";
import { AuthProvider } from '@/shared/context/AuthContext';
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from '@/shared/context/ThemeContext';

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <LearningProvider>
                <ThemeProvider>
                    <MotionConfig reducedMotion="user">
                        <LearnerSetupGate>{children}</LearnerSetupGate>
                    </MotionConfig>
                </ThemeProvider>
            </LearningProvider>
        </AuthProvider>
    );
}
