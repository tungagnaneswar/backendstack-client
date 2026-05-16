import api from "@/shared/services/api";

export const profileService = {
    async getUserProfile() {
        try {
            return await api.get("/user/profile");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch profile");
        }
    },

    async updateProfile(data: any) {
        try {
            return await api.put("/user/profile", data);
        } catch (error: any) {
            throw new Error(error.message || "Failed to update profile");
        }
    },

    async getPreferences() {
        try {
            return await api.get("/user/preferences");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch preferences");
        }
    },
};
