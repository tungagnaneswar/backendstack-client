import { db } from "@/services/db";

export async function getUserForAuth(email: string) {
  const res = await db.query("SELECT * FROM users WHERE email = $1", [email]);
  return res.rows[0];
}
