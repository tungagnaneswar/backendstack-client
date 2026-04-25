import { db } from "../src/services/db";
import bcrypt from "bcryptjs";

async function main() {
  try {
    // Create users table
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255),
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    console.log("Table 'users' ensured.");

    // Check if admin exists
    const res = await db.query("SELECT * FROM users WHERE email = $1", ["admin@gnanadhan.com"]);
    if (res.rows.length === 0) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await db.query(
        "INSERT INTO users (email, password, name, role) VALUES ($1, $2, $3, $4)",
        ["admin@gnanadhan.com", hashedPassword, "Admin User", "admin"]
      );
      console.log("Admin user created (admin@gnanadhan.com / admin123)");
    } else {
      console.log("Admin user already exists.");
    }
  } catch (err) {
    console.error("Error seeding DB:", err);
  } finally {
    process.exit(0);
  }
}

main();
