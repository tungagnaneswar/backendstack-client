import api from "@/shared/services/api";

export const paymentService = {
    async initializePayment(data: Record<string, unknown>) {
        try {
            return await api.post("/payments/initialize", data);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to initialize payment");
        }
    },

    async verifyPayment(paymentId: string) {
        try {
            return await api.get(`/payments/${paymentId}/verify`);
        } catch (error) {
            throw error instanceof Error ? error : new Error("Failed to verify payment");
        }
    },
};
