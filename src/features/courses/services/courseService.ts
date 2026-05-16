import api from "@/shared/services/api";

export const courseService = {
    async getAllCourses() {
        try {
            return await api.get("courses");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch courses");
        }
    },

    async getCourse(courseId: string) {
        try {
            return await api.get(`courses/${courseId}`);
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch course");
        }
    },

    async getCourseBySlug(slug: string) {
        try {
            return await api.get(`courses/slug/${slug}`);
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch course");
        }
    },

    async enrollCourse(courseId: string) {
        try {
            return await api.post(`courses/${courseId}/enroll`);
        } catch (error: any) {
            throw new Error(error.message || "Failed to enroll course");
        }
    },

    async getProgress(courseId: string) {
        try {
            return await api.get(`courses/${courseId}/progress`);
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch progress");
        }
    },
};
