"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { validateLogin, validateRegister } from "./auth.validator";
import { authenticateUser, registerUser } from "./auth.service";

export async function loginAdmin(prevState: unknown, formData: FormData) {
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
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Login error:", error);
    if (error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    return { error: error.message || "Unknown error" };
  }
  
  redirect("/");
}

export async function registerStudent(prevState: unknown, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validation = validateRegister({ name, email, password });
  if (!validation.valid) {
    return { error: validation.error };
  }

  try {
    const user = await registerUser({ name, email, password });

    const cookieStore = await cookies();
    cookieStore.set("session_id", String(user.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Register error:", error);
    if (error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    return { error: error.message || "Unknown error" };
  }
  
  redirect("/");
}

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete("session_id");
  redirect("/");
}
