import api from "@/shared/services/api";

export const dashboardService = {
    async getUserStats() {
        try {
            return await api.get("/user/stats");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch user stats");
        }
    },

    async getUserActivity() {
        try {
            return await api.get("/user/activity");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch user activity");
        }
    },

    async getCourseProgress() {
        try {
            return await api.get("/user/courses/progress");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch course progress");
        }
    },
};
