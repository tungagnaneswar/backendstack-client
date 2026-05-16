import api from "@/shared/services/api";

export const adminService = {
    async getUsers() {
        try {
            return await api.get("/admin/users");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch users");
        }
    },

    async getAnalytics() {
        try {
            return await api.get("/admin/analytics");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch analytics");
        }
    },

    async getContent() {
        try {
            return await api.get("/admin/content");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch content");
        }
    },
};
