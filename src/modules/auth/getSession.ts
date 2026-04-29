import { cookies } from "next/headers";
import { db } from "@/services/db";

export interface SessionUser {
  id: number;
  name: string;
  email: string;
}

export async function getSession(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("session_id")?.value;

    if (!sessionId) {
      return null;
    }

    const res = await db.query(
      "SELECT id, name, email FROM users WHERE id = $1",
      [sessionId]
    );

    if (res.rows.length === 0) {
      return null;
    }

    return res.rows[0] as SessionUser;
  } catch (error) {
    console.error("getSession error:", error);
    return null;
  }
}
