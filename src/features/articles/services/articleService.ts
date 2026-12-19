import api from "@/shared/services/api";

export const articleService = {
    async getAllArticles() {
        try {
            return await api.get("/articles");
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch articles");
        }
    },

    async getArticle(slug: string) {
        try {
            return await api.get(`/articles/${slug}`);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to fetch article");
        }
    },
};
