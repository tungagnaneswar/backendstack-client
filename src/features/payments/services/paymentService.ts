import api from "@/shared/services/api";

export const paymentService = {
    async initializePayment(data: any) {
        try {
            return await api.post("/payments/initialize", data);
        } catch (error: any) {
            throw new Error(error.message || "Failed to initialize payment");
        }
    },

    async verifyPayment(paymentId: string) {
        try {
            return await api.get(`/payments/${paymentId}/verify`);
        } catch (error: any) {
            throw new Error(error.message || "Failed to verify payment");
        }
    },
};
