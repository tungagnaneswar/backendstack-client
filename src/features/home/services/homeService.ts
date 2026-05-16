import api from "@/shared/services/api";

export const homeService = {
    async getHomeData() {
        try {
            return await api.get("/home/data");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch home data");
        }
    },

    async getFeaturedCourses() {
        try {
            return await api.get("/home/featured-courses");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch featured courses");
        }
    },
};
