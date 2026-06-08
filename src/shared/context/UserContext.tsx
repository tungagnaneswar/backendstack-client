'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { mockDashboardData } from '@/data/mock/dashboard';
import { mockInterviewData } from '@/data/mock/interview';

interface UserLearningData {
    enrolledCourses: typeof mockDashboardData.enrolledCourses;
    activePath: typeof mockDashboardData.activePath;
    learningStreak: typeof mockDashboardData.learningStreak;
    achievements: typeof mockDashboardData.achievements;
    certificates: typeof mockDashboardData.certificates;
    weeklyGoal: typeof mockDashboardData.weeklyGoal;
    interviewStats: typeof mockInterviewData.stats;
    interviewSessions: typeof mockInterviewData.upcomingSessions;
    recentInterviews: typeof mockInterviewData.recentInterviews;
}

interface UserContextType {
    learningData: UserLearningData | null;
    isLoadingData: boolean;
    refreshData: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, user } = useAuth();
    const [learningData, setLearningData] = useState<UserLearningData | null>(null);
    const [isLoadingData, setIsLoadingData] = useState(false);

    useEffect(() => {
        if (isAuthenticated && user) {
            fetchUserData();
        } else {
            setLearningData(null);
        }
    }, [isAuthenticated, user]);

    const fetchUserData = async () => {
        setIsLoadingData(true);
        try {
            // Simulate API fetch delay
            await new Promise(resolve => setTimeout(resolve, 600));
            
            // In a real app, this would fetch from backend using user.id
            setLearningData({
                enrolledCourses: mockDashboardData.enrolledCourses,
                activePath: mockDashboardData.activePath,
                learningStreak: mockDashboardData.learningStreak,
                achievements: mockDashboardData.achievements,
                certificates: mockDashboardData.certificates,
                weeklyGoal: mockDashboardData.weeklyGoal,
                interviewStats: mockInterviewData.stats,
                interviewSessions: mockInterviewData.upcomingSessions,
                recentInterviews: mockInterviewData.recentInterviews,
            });
        } catch (error) {
            console.error("Failed to fetch user learning data", error);
        } finally {
            setIsLoadingData(false);
        }
    };

    const refreshData = async () => {
        if (isAuthenticated) {
            await fetchUserData();
        }
    };

    return (
        <UserContext.Provider value={{ learningData, isLoadingData, refreshData }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUserContext() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUserContext must be used within a UserProvider');
    }
    return context;
}
