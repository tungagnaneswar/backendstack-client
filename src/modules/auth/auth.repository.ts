import { db } from "@/services/db";

export async function getUserForAuth(email: string) {
  const res = await db.query("SELECT * FROM users WHERE email = $1", [email]);
  return res.rows[0];
}

export async function createUser(email: string, passwordHash: string, name: string) {
  const res = await db.query(
    "INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING id, email, name",
    [email, passwordHash, name]
  );
  return res.rows[0];
}
