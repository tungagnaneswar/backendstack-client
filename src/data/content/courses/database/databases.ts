import type { Course } from "../index";

export const introToDatabases: Course = {
  slug: "introduction-to-databases",
  title: "Introduction to Databases & SQL",
  description: "Understand the core concepts of relational databases, tables, and basic SQL queries.",
  category: "Databases & SQL",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["SQL", "Database", "Relational", "Queries"],
  sections: [
    {
      id: "what-is-db",
      title: "What is a Relational Database?",
      content: `A relational database stores information in highly structured tables (rows and columns). Think of it like a highly optimized Excel spreadsheet.
The language we use to talk to these databases is **SQL** (Structured Query Language).`
    },
    {
      id: "basic-queries",
      title: "Basic SQL Queries",
      content: `Here are the foundational commands for interacting with a database:

- **SELECT**: Retrieve data.
- **INSERT**: Add new data.
- **UPDATE**: Modify existing data.
- **DELETE**: Remove data.

\`\`\`sql
-- Retrieve all users older than 18
SELECT first_name, last_name 
FROM users 
WHERE age > 18;
\`\`\``
    }
  ]
};

export const databaseJoins: Course = {
  slug: "mastering-sql-joins",
  title: "Mastering SQL Joins",
  description: "Learn how to combine data from multiple tables using INNER, LEFT, RIGHT, and FULL JOINs.",
  category: "Databases & SQL",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "8 min read",
  keywords: ["SQL", "Joins", "Inner Join", "Left Join"],
  sections: [
    {
      id: "why-joins",
      title: "Why Do We Need Joins?",
      content: `In a relational database, data is split across multiple tables to avoid duplication (Normalization). For example, a \`users\` table and an \`orders\` table. To see which user made which order, we must JOIN the tables together.`
    },
    {
      id: "inner-join",
      title: "The INNER JOIN",
      content: `An INNER JOIN returns only the rows where there is a match in *both* tables.

\`\`\`sql
SELECT users.name, orders.product
FROM users
INNER JOIN orders ON users.id = orders.user_id;
\`\`\``
    }
  ]
};

export const databasesCourses = [introToDatabases, databaseJoins];
