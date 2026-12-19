import api from "@/shared/services/api";

export const courseService = {
    async getAllCourses() {
        try {
            return await api.get("courses");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch courses");
        }
    },

    async getCourse(courseId: string) {
        try {
            return await api.get(`courses/${courseId}`);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch course");
        }
    },

    async getCourseBySlug(slug: string) {
        try {
            return await api.get(`courses/slug/${slug}`);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch course");
        }
    },

    async enrollCourse(courseId: string) {
        try {
            return await api.post(`courses/${courseId}/enroll`);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to enroll course");
        }
    },

    async getProgress(courseId: string) {
        try {
            return await api.get(`courses/${courseId}/progress`);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch progress");
        }
    },
};
