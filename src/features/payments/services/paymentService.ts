import { apiClient } from "@/shared/api/client";

export const paymentService = {
  async getPlans() {
    const response = await apiClient.get("/payments/plans");
    return response.data.data;
  },

  async createOrder(planId: string) {
    const response = await apiClient.post("/payments/create-order", { planId });
    return response.data.data;
  },

  async verifyPayment(payload: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) {
    const response = await apiClient.post("/payments/verify", payload);
    return response.data.data;
  },

  async getMySubscription() {
    const response = await apiClient.get("/payments/my-subscription");
    return response.data.data;
  },

  async getHistory() {
    const response = await apiClient.get("/payments/history");
    return response.data.data;
  },

  async cancelSubscription(subscriptionId: string) {
    const response = await apiClient.post(`/payments/cancel/${encodeURIComponent(subscriptionId)}`);
    return response.data.data;
  },
};
