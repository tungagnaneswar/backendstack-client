import type { Course } from "../index";

export const introToDatabases: Course = {
  slug: "introduction-to-sql-databases",
  title: "Introduction to SQL & Databases",
  description: "A crystal-clear foundation in relational databases, covering the essentials of SQL with insights into MySQL and PostgreSQL.",
  category: "Databases & SQL",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "15 min read",
  keywords: ["SQL", "Database", "MySQL", "PostgreSQL", "DDL", "DML"],
  sections: [
    {
      id: "what-is-relational-db",
      title: "What is a Relational Database?",
      content: `A relational database organizes data into tables (rows and columns) linked by predefined relationships. It's like a highly structured Excel workbook where sheets can reference each other securely and efficiently.

The language used to interact with these databases is **SQL** (Structured Query Language).`
    },
    {
      id: "mysql-vs-postgresql",
      title: "MySQL vs PostgreSQL: The Giants",
      content: `While both use SQL, they have different philosophies:
- **MySQL**: Known for speed, simplicity, and widespread adoption in web development (the 'M' in LAMP stack). It is highly optimized for read-heavy operations.
- **PostgreSQL**: An advanced, open-source object-relational database system. Known for standard compliance, extensibility, and handling complex queries, massive datasets, and advanced data types (like JSONB).`
    },
    {
      id: "data-types",
      title: "Core Data Types",
      content: `Choosing the right data type is crucial for performance and integrity.
- **Strings**: \`VARCHAR(n)\` (variable length), \`CHAR(n)\` (fixed length), \`TEXT\` (unlimited length in Postgres, up to 65KB in MySQL).
- **Numbers**: \`INT\`, \`BIGINT\`, \`DECIMAL(p, s)\` (exact precision), \`FLOAT\`, \`DOUBLE\`.
- **Date/Time**: \`DATE\`, \`TIME\`, \`TIMESTAMP\` (timezone aware in Postgres with \`TIMESTAMPTZ\`), \`DATETIME\` (MySQL).
- **Boolean**: \`BOOLEAN\` (true/false). MySQL stores this as \`TINYINT(1)\`.`
    },
    {
      id: "ddl-commands",
      title: "DDL: Data Definition Language",
      content: `DDL commands define the structure (schema) of the database.
      
\`\`\`sql
-- CREATE: Create a new table
CREATE TABLE users (
    id SERIAL PRIMARY KEY, -- 'SERIAL' in Postgres, 'INT AUTO_INCREMENT' in MySQL
    username VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ALTER: Modify an existing structure
ALTER TABLE users ADD COLUMN email VARCHAR(255);

-- DROP: Delete a table completely
DROP TABLE users;

-- TRUNCATE: Empty all rows from a table quickly
TRUNCATE TABLE users;
\`\`\``
    },
    {
      id: "dml-and-dql",
      title: "DML & DQL: Manipulating and Querying Data",
      content: `DML (Data Manipulation Language) modifies data, while DQL (Data Query Language) retrieves it.

\`\`\`sql
-- INSERT (DML)
INSERT INTO users (username, email) VALUES ('alice', 'alice@example.com');

-- UPDATE (DML)
UPDATE users SET email = 'alice.new@example.com' WHERE username = 'alice';

-- DELETE (DML)
DELETE FROM users WHERE username = 'alice';

-- SELECT (DQL): Retrieving Data
SELECT id, username FROM users 
WHERE created_at > '2023-01-01' 
ORDER BY username ASC 
LIMIT 10;
\`\`\``
    }
  ]
};

export const intermediateSql: Course = {
  slug: "intermediate-sql-joins-aggregations",
  title: "Intermediate SQL: Joins & Aggregations",
  description: "Master combining data across tables, applying constraints, and summarizing data with aggregate functions.",
  category: "Databases & SQL",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "20 min read",
  keywords: ["SQL", "Joins", "Group By", "Constraints", "Subqueries"],
  sections: [
    {
      id: "database-constraints",
      title: "Database Constraints",
      content: `Constraints enforce rules on data to maintain accuracy and reliability (Data Integrity).
- \`PRIMARY KEY\`: Uniquely identifies each record.
- \`FOREIGN KEY\`: Ensures referential integrity by linking to a Primary Key in another table.
- \`UNIQUE\`: Ensures all values in a column are different.
- \`NOT NULL\`: Ensures a column cannot have a NULL value.
- \`CHECK\`: Ensures values satisfy a specific condition.

\`\`\`sql
CREATE TABLE orders (
    id INT PRIMARY KEY,
    user_id INT,
    amount DECIMAL(10,2) CHECK (amount > 0),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
\`\`\``
    },
    {
      id: "sql-joins",
      title: "Mastering Joins",
      content: `Joins combine rows from two or more tables based on related columns.
- **INNER JOIN**: Returns records that have matching values in *both* tables.
- **LEFT (OUTER) JOIN**: Returns all records from the left table, and matched records from the right. Unmatched right side becomes NULL.
- **RIGHT (OUTER) JOIN**: Returns all records from the right table, and matched records from the left.
- **FULL (OUTER) JOIN**: Returns all records when there is a match in either left or right table. *(Note: MySQL does not natively support FULL OUTER JOIN; you must simulate it using a LEFT JOIN UNIONed with a RIGHT JOIN).*

\`\`\`sql
SELECT users.username, orders.amount
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
\`\`\``
    },
    {
      id: "aggregations",
      title: "Aggregations & GROUP BY",
      content: `Aggregate functions perform a calculation on a set of values and return a single value: \`COUNT()\`, \`SUM()\`, \`AVG()\`, \`MAX()\`, \`MIN()\`.

The \`GROUP BY\` statement groups rows that have the same values into summary rows. The \`HAVING\` clause is used instead of \`WHERE\` to filter grouped records.

\`\`\`sql
SELECT department, COUNT(id) as total_employees, AVG(salary) as avg_salary
FROM employees
WHERE is_active = true
GROUP BY department
HAVING AVG(salary) > 50000;
\`\`\``
    },
    {
      id: "subqueries",
      title: "Subqueries & Derived Tables",
      content: `A subquery is a query nested inside another query.

\`\`\`sql
-- Subquery in the WHERE clause
SELECT name FROM products 
WHERE price > (SELECT AVG(price) FROM products);

-- Derived table in the FROM clause
SELECT category, max_price 
FROM (
    SELECT category, MAX(price) as max_price 
    FROM products 
    GROUP BY category
) AS category_max
WHERE max_price > 100;
\`\`\``
    }
  ]
};

export const advancedSql: Course = {
  slug: "advanced-sql-window-functions-cte",
  title: "Advanced SQL: CTEs, Window Functions & JSON",
  description: "Level up your SQL skills with Common Table Expressions, Window Functions, and handling complex data types like JSON.",
  category: "Databases & SQL",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "25 min read",
  keywords: ["Window Functions", "CTE", "JSONB", "PostgreSQL", "Advanced SQL"],
  sections: [
    {
      id: "ctes",
      title: "Common Table Expressions (CTEs)",
      content: `CTEs (\`WITH\` clause) provide a way to write auxiliary statements for use in a larger query. They make complex queries much more readable than nested subqueries.

\`\`\`sql
WITH RegionalSales AS (
    SELECT region, SUM(amount) AS total_sales
    FROM orders
    GROUP BY region
)
SELECT region, total_sales 
FROM RegionalSales 
WHERE total_sales > 100000;
\`\`\`

PostgreSQL and MySQL 8.0+ also support **Recursive CTEs**, which are perfect for querying hierarchical data like organizational charts or graph trees.`
    },
    {
      id: "window-functions",
      title: "Window Functions",
      content: `Unlike aggregate functions that collapse rows into a single result, window functions perform calculations across a set of table rows related to the current row, but *retain the individual rows*.

Key functions: \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\`, \`LEAD()\`, \`LAG()\`.

\`\`\`sql
SELECT 
    employee_id, 
    department, 
    salary,
    -- Rank employees by salary within their department
    RANK() OVER(PARTITION BY department ORDER BY salary DESC) as dept_rank,
    -- Compare with the previous employee's salary
    salary - LAG(salary, 1) OVER(ORDER BY salary) as salary_diff
FROM employees;
\`\`\``
    },
    {
      id: "json-handling",
      title: "Handling JSON Data",
      content: `Modern databases support NoSQL-like features by allowing JSON data storage.
- **MySQL**: Provides the \`JSON\` data type and functions like \`JSON_EXTRACT\`.
- **PostgreSQL**: Unmatched in this area with \`JSONB\` (binary JSON). It allows indexing JSON data, making queries incredibly fast.

\`\`\`sql
-- PostgreSQL JSONB query example
SELECT id, metadata->>'browser' as browser
FROM user_sessions
WHERE metadata @> '{"os": "macOS"}'; -- Check if JSON contains a key/value
\`\`\``
    },
    {
      id: "set-operations",
      title: "Set Operations",
      content: `Set operations combine the results of two or more queries into a single result set.
- \`UNION\`: Combines distinct rows from multiple queries.
- \`UNION ALL\`: Combines all rows, including duplicates (faster).
- \`INTERSECT\`: Returns rows common to both queries (Native in Postgres, requires subqueries/joins in MySQL).
- \`EXCEPT\` (or \`MINUS\`): Returns rows from the first query that are not in the second (Native in Postgres).`
    }
  ]
};

export const databaseArchitecture: Course = {
  slug: "database-architecture-optimization",
  title: "Database Architecture & Performance Optimization",
  description: "Understand the inner workings of relational databases: indexing, transactions, ACID properties, and scaling.",
  category: "Databases & SQL",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "30 min read",
  keywords: ["Indexes", "ACID", "Transactions", "Normalization", "Performance"],
  sections: [
    {
      id: "acid-transactions",
      title: "Transactions & ACID Properties",
      content: `A transaction is a sequence of operations performed as a single logical unit of work. Databases guarantee reliability using ACID:
- **Atomicity**: "All or nothing". If one part of the transaction fails, the entire transaction fails.
- **Consistency**: The database transitions from one valid state to another.
- **Isolation**: Concurrent transactions do not interfere with each other.
- **Durability**: Once a transaction is committed, it remains saved even in case of a system crash.

\`\`\`sql
BEGIN; -- Start transaction
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT; -- Save changes (or ROLLBACK to undo)
\`\`\``
    },
    {
      id: "indexing",
      title: "Indexes: Speeding Up Queries",
      content: `An index is a data structure that improves the speed of data retrieval operations at the cost of additional storage and slower writes (INSERT/UPDATE/DELETE).

- **B-Tree**: The default index type. Great for equality and range queries (\`=\`, \`<\`, \`>\`, \`BETWEEN\`).
- **Hash**: Good only for exact equality matching.
- **PostgreSQL Specific Indexes**: 
  - \`GIN\` (Generalized Inverted Index): Excellent for arrays and full-text search.
  - \`GiST\`: Used for geometric data and custom data types.

\`\`\`sql
CREATE INDEX idx_user_email ON users(email);
\`\`\``
    },
    {
      id: "normalization",
      title: "Database Normalization",
      content: `Normalization is the process of organizing data to reduce redundancy and improve data integrity.
- **1NF (First Normal Form)**: Each column contains atomic (indivisible) values.
- **2NF**: It is in 1NF, and all non-key attributes are fully dependent on the primary key.
- **3NF**: It is in 2NF, and there is no transitive dependency (non-key columns do not depend on other non-key columns).

While normalization reduces redundancy, heavily normalized databases might require complex \`JOIN\`s. Sometimes, intentional **Denormalization** is used for read-heavy performance optimization.`
    },
    {
      id: "views-and-triggers",
      title: "Views, Materialized Views, and Triggers",
      content: `- **Views**: Virtual tables based on the result-set of an SQL statement. They simplify complex queries but do not store data themselves.
- **Materialized Views (PostgreSQL)**: Similar to views but physically store the data. They provide massive performance boosts for complex aggregations but need to be refreshed periodically.
- **Triggers**: Stored procedures that automatically execute when an event (INSERT, UPDATE, DELETE) occurs on a table. Useful for audit logging.`
    },
    {
      id: "explain-plan",
      title: "Query Optimization: EXPLAIN",
      content: `Before blindly adding indexes, use the \`EXPLAIN\` (and \`EXPLAIN ANALYZE\` in Postgres) command to see the query execution plan. It shows how the database intends to execute the query, helping identify bottlenecks like "Sequential Scans" (reading every row) vs "Index Scans".`
    }
  ]
};

export const databasesCourses = [introToDatabases, intermediateSql, advancedSql, databaseArchitecture];
