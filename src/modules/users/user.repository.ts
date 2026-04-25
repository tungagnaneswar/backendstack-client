import { db } from "@/services/db";
import { User } from "@/types";

export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
    return result.rows[0] || null;
  } catch (error) {
    console.error("Error fetching user by email:", error);
    throw new Error("Failed to fetch user");
  }
}

export async function getUserById(id: string): Promise<User | null> {
  try {
    const result = await db.query("SELECT * FROM users WHERE id = $1", [id]);
    return result.rows[0] || null;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    throw new Error("Failed to fetch user");
  }
}

export async function createUser(data: { email: string; name?: string }): Promise<User> {
  try {
    const result = await db.query(
      "INSERT INTO users (email, name) VALUES ($1, $2) RETURNING *",
      [data.email, data.name || null]
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error creating user:", error);
    throw new Error("Failed to create user");
  }
}

export async function updateUser(id: string, data: Partial<{ name: string; email: string }>): Promise<User | null> {
  try {
    // Basic implementation for demonstration
    const result = await db.query(
      `UPDATE users 
       SET name = COALESCE($1, name), 
           email = COALESCE($2, email), 
           "updatedAt" = NOW() 
       WHERE id = $3 
       RETURNING *`,
      [data.name, data.email, id]
    );
    return result.rows[0] || null;
  } catch (error) {
    console.error("Error updating user:", error);
    throw new Error("Failed to update user");
  }
}

export async function deleteUser(id: string): Promise<boolean> {
  try {
    const result = await db.query("DELETE FROM users WHERE id = $1", [id]);
    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error("Error deleting user:", error);
    throw new Error("Failed to delete user");
  }
}
