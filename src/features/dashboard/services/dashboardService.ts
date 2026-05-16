import api from "@/shared/services/api";

export const dashboardService = {
    async getUserStats() {
        try {
            return await api.get("/user/stats");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch user stats");
        }
    },

    async getUserActivity() {
        try {
            return await api.get("/user/activity");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch user activity");
        }
    },

    async getCourseProgress() {
        try {
            return await api.get("/user/courses/progress");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch course progress");
        }
    },
};
