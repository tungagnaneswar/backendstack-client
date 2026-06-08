"use server";

import api from "@/shared/services/api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Helper to handle the cookie setting from backend response
 */
async function handleAuthResponse(response: any) {
    if (response.success && response.data.token) {
        const cookieStore = await cookies();
        cookieStore.set("token", response.data.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 7 * 24 * 60 * 60, // 7 days
            path: "/",
        });
        return { success: true };
    }
    return { error: response.error || "Authentication failed" };
}

export async function loginAction(prevState: any, formData: FormData) {
    try {
        const credentials = Object.fromEntries(formData);
        const response: any = await api.post("/auth/login", credentials);
        const result = await handleAuthResponse(response);
        if (result.error) return result;
    } catch (error: any) {
        return { error: error.message };
    }
    redirect("/");
}

export async function registerAction(prevState: any, formData: FormData) {
    try {
        const userData = Object.fromEntries(formData);
        const response: any = await api.post("/auth/register", userData);
        const result = await handleAuthResponse(response);
        if (result.error) return result;
    } catch (error: any) {
        return { error: error.message };
    }
    redirect("/");
}

export async function logoutAction() {
    try {
        await api.post("/auth/logout");
    } catch (error) {
        console.error("Logout error:", error);
    }
    const cookieStore = await cookies();
    cookieStore.delete("token");
    redirect("/login");
}

export async function getSession() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;
        if (!token) return null;

        const response = await api.get("/auth/me", {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response?.data || null;
    } catch (error) {
        // Suppress session error logging to avoid Next.js error overlays for caught network/auth errors
        return null;
    }
}
