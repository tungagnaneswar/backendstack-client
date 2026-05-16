import api from "@/shared/services/api";

export const articleService = {
    async getAllArticles() {
        try {
            return await api.get("/articles");
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch articles");
        }
    },

    async getArticle(slug: string) {
        try {
            return await api.get(`/articles/${slug}`);
        } catch (error: any) {
            throw new Error(error.message || "Failed to fetch article");
        }
    },
};
