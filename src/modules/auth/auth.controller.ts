"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { validateLogin } from "./auth.validator";
import { authenticateUser } from "./auth.service";

export async function loginAdmin(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validation = validateLogin({ email, password });
  if (!validation.valid) {
    return { error: validation.error };
  }

  try {
    const user = await authenticateUser({ email, password });

    const cookieStore = await cookies();
    cookieStore.set("session_id", String(user.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });
  } catch (error: any) {
    console.error("Login error:", error);
    if (error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    return { error: error.message || "Unknown error" };
  }
  
  redirect("/dashboard");
}
