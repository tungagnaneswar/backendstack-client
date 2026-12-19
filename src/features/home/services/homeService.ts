import api from "@/shared/services/api";

export const homeService = {
    async getHomeData() {
        try {
            return await api.get("/home/data");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch home data");
        }
    },

    async getFeaturedCourses() {
        try {
            return await api.get("/home/featured-courses");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch featured courses");
        }
    },
};
