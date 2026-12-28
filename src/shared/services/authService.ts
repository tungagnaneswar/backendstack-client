import { apiClient } from "@/shared/api/client";

export interface VerifyEmailResult {
  verified: boolean;
  email: string;
  message: string;
}

export interface AuthMessageResult {
  message: string;
}

export const authService = {
  async verifyEmail(token: string): Promise<VerifyEmailResult> {
    const res = await apiClient.post("/auth/verify-email", { token });
    return res.data?.data ?? res.data;
  },

  async resendVerification(email: string): Promise<AuthMessageResult> {
    const res = await apiClient.post("/auth/resend-verification", { email });
    return res.data?.data ?? res.data;
  },

  async forgotPassword(email: string): Promise<AuthMessageResult> {
    const res = await apiClient.post("/auth/forgot-password", { email });
    return res.data?.data ?? res.data;
  },

  async resetPassword(token: string, password: string): Promise<AuthMessageResult> {
    const res = await apiClient.post("/auth/reset-password", { token, password });
    return res.data?.data ?? res.data;
  },
};
