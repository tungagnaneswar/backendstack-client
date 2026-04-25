import { Pool } from "pg";

const rawConnectionString = process.env.DATABASE_URL;

if (!rawConnectionString) {
    console.error("CRITICAL ERROR: DATABASE_URL is not defined in environment variables.");
    console.error("Please ensure you have a .env file with DATABASE_URL set and restart your server.");
}

// Clean the connection string: remove quotes and the sslmode parameter since we handle SSL in the config object
const connectionString = rawConnectionString?.replace(/\"/g, "").replace("?sslmode=require", "");

export const db = new Pool({
    connectionString,
    ssl: {
        rejectUnauthorized: false
    }
});

