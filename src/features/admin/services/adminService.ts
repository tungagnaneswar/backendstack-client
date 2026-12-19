import api from "@/shared/services/api";

export const adminService = {
    async getUsers() {
        try {
            return await api.get("/admin/users");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch users");
        }
    },

    async getAnalytics() {
        try {
            return await api.get("/admin/analytics");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch analytics");
        }
    },

    async getContent() {
        try {
            return await api.get("/admin/content");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch content");
        }
    },
};
