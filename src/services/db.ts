import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL?.replace("?sslmode=require", "");

export const db = new Pool({
    connectionString,
    ssl: {
        rejectUnauthorized: false
    }
});
