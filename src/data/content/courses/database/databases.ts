import type { Course } from "../index";

const setup = "[Set up the practice tables](/courses/databases/reservation-schema)";
const sql = (query: string) => "\n\n```sql\n" + query.trim() + "\n```";

function lesson(
  slug: string, title: string, description: string, topics: string[],
  sections: [string, string, string][], question: string, answer: string,
): Course {
  const words = sections.map(section => section[2]).join(" ").split(/\s+/).length;
  return {
    slug, title, description, category: "Databases & SQL", author: "BackendStack", date: "",
    readTime: Math.max(2, Math.ceil(words / 100)) + " min read",
    keywords: ["PostgreSQL", "SQL", ...topics],
    sections: [
      ...sections.map(([id, title, content]) => ({ id, title, content })),
      { id: "practice", title: "Try it yourself", content: question },
      { id: "solution", title: "Check your answer", content: answer },
    ],
  };
}

export const databasesCourses: Course[] = [
  lesson(
    "introduction-to-sql-databases", "Where does a backend store data?",
    "Follow one book search from a browser to a Java service and back.", ["relational database", "Java"],
    [
      ["what-is-relational-db", "Follow one request", `A reader opens a book page. The browser sends **GET /books/10**. A Java controller reads the ID, a service checks what the reader may see, and a repository asks the database for that book.

The database stores committed records even when Java restarts. A **table** groups similar records. Each **row** represents one item. Each **column** holds one fact about it.

| id | title | available |
| --- | --- | --- |
| 10 | Java Basics | 1 |
| 20 | SQL Lab | 2 |

Here 10 identifies the book title. The 1 means one copy remains available.`],
      ["query", "Ask for one row", `SQL stands for Structured Query Language. Read this example first. You will create the tables in the next lesson.` + sql(`
SELECT title, available
FROM books
WHERE id = 10;`) + `

**SELECT** names the facts you need. **FROM** names the table. **WHERE** keeps matching rows. Java can turn the result into JSON for the browser.

\`\`\`json
{"title":"Java Basics","available":1}
\`\`\`

An empty result means no matching book. A row with zero available copies means the book exists and is out of stock. Those cases deserve different messages.`],
      ["mysql-vs-postgresql", "Choose a practice environment", `PostgreSQL and MySQL are database systems that understand SQL. Details such as how they return an inserted row differ. This course uses **PostgreSQL 17** throughout.

Open an empty practice database in pgAdmin's Query Tool or psql. Keep the same database for every lesson. Never run the exercises against your application database. [PostgreSQL tutorial](https://www.postgresql.org/docs/17/tutorial.html)`],
    ],
    "The service asks for book 99. What should it return if only books 10 and 20 exist?",
    "The query returns no rows. A single-book endpoint can return HTTP 404. Searching a collection for the same ID could instead return an empty list.",
  ),

  lesson(
    "reservation-schema", "Build a small library database",
    "Create three related tables and load the sample data used throughout the course.", ["DDL", "primary key", "foreign key"],
    [
      ["model", "Decide what one row means", `One **reader** is a person. One **book** is a title with a count of available copies. One **reservation** records a reader taking one copy. A reader can reserve several titles and a title can have several readers. The reservations table connects them.

Use a new practice database. Run both blocks below in order, once. Later exercises undo their own changes with ROLLBACK.`],
      ["ddl-commands", "Create the structure", `A **primary key** uniquely identifies a row. A **foreign key** points to an existing row. Create readers and books first because reservations depends on them.` + sql(`
CREATE TABLE readers (
  id integer PRIMARY KEY,
  name text NOT NULL,
  email text UNIQUE
);

CREATE TABLE books (
  id integer PRIMARY KEY,
  title text NOT NULL,
  available integer NOT NULL CHECK (available >= 0)
);

CREATE TABLE reservations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reader_id integer NOT NULL REFERENCES readers(id),
  book_id integer NOT NULL REFERENCES books(id),
  reserved_at timestamptz NOT NULL DEFAULT now()
);`) + `

CREATE TABLE defines the structure. PostgreSQL generates reservation IDs for us. A missing timestamp uses the current transaction's start time.`],
      ["seed", "Load the starting snapshot", `INSERT adds rows. The available counts already reflect these reservations. The database will never infer a stock change from a reservation row alone.` + sql(`
INSERT INTO readers (id, name, email) VALUES
  (1, 'Maya', 'maya@example.test'),
  (2, 'Ravi', NULL),
  (3, 'Isha', 'isha@example.test');

INSERT INTO books (id, title, available) VALUES
  (10, 'Java Basics', 1),
  (20, 'SQL Lab', 2),
  (30, 'API Design', 0);

INSERT INTO reservations (reader_id, book_id, reserved_at) VALUES
  (1, 10, '2026-01-02 09:00+00'),
  (1, 20, '2026-01-03 10:00+00'),
  (2, 20, '2026-01-03 11:00+00');`)],
    ],
    "Which reader has no reservations? Check the reader IDs in the third table.",
    "Isha has ID 3. Only 1 and 2 appear in reader_id. Verify the setup with this query. Each count should be 3." + sql(`
SELECT (SELECT count(*) FROM readers) AS people,
       (SELECT count(*) FROM books) AS titles,
       (SELECT count(*) FROM reservations) AS bookings;`),
  ),

  lesson(
    "types-and-constraints", "Choose types and protect your data",
    "Turn backend rules into checks that apply to every writer.", ["constraints", "data types", "NULL"],
    [
      ["data-types", "Match a type to a fact", `Use **integer** for whole copies and **numeric(8,2)** for exact amounts with two decimal places. A phone number belongs in text because leading zeros matter. A **date** holds a calendar day. A **timestamptz** represents an instant and displays it in the session time zone.

For an event log, two readers in different time zones should agree about the instant. Convert it to a specific zone for display.` + sql(`
SELECT reserved_at AT TIME ZONE 'UTC' AS utc_time
FROM reservations ORDER BY reserved_at LIMIT 1;`) + "\n\nThe first event occurred at 09:00 UTC on January 2, 2026."],
      ["database-constraints", "Know which rule catches a mistake", `- PRIMARY KEY prevents duplicate or missing IDs.
- UNIQUE prevents two rows from using the same non-null email. PostgreSQL allows several missing emails by default.
- NOT NULL requires a value. An empty string still counts as a value.
- CHECK rejects a false condition. A missing value can make a check unknown, so stock also needs NOT NULL.
- REFERENCES rejects a reservation for a missing reader or book.

Java validation gives quick feedback. Database constraints also protect writes from imports and other services. [Constraint examples](https://www.postgresql.org/docs/17/ddl-constraints.html)`],
    ],
    "Would the current schema accept a reader whose name contains only spaces? How could you prevent it?",
    "Yes. Spaces are a text value. Test a rule that trims spaces before checking the length. ROLLBACK removes the test rule." + sql(`
BEGIN;
ALTER TABLE readers ADD CONSTRAINT name_present
  CHECK (length(trim(name)) > 0);
ROLLBACK;`),
  ),

  lesson(
    "filter-sort-null", "Filter, sort and handle missing values",
    "Build the query behind a list of available books.", ["WHERE", "ORDER BY", "NULL"],
    [
      ["filter", "Pick the first available title", setup + " before running these examples. The endpoint needs the book with the most spare copies." + sql(`
SELECT id, title, available
FROM books
WHERE available > 0
ORDER BY available DESC, id ASC
LIMIT 1;`) + `

WHERE removes API Design. DESC puts the largest count first. If counts tie, the smaller ID wins. LIMIT keeps one row. **SQL Lab** wins with two copies. Without ORDER BY, the first row could change.`],
      ["unknown", "Find readers without email", `NULL means a value is missing. Comparing anything to NULL with an equals sign gives an unknown result. WHERE keeps only true results. Use IS NULL to test for a missing value.` + sql(`
SELECT name, COALESCE(email, 'No email') AS contact
FROM readers WHERE email IS NULL;`) + "\n\nRavi appears with the label No email. COALESCE chooses the first non-null value for display and leaves the stored row unchanged."],
    ],
    "Return titles with zero copies or with at least two copies. Put the smallest count first.",
    "API Design comes first, then SQL Lab. OR accepts either condition. AND would require both at once." + sql(`
SELECT title FROM books
WHERE available = 0 OR available >= 2
ORDER BY available, id;`),
  ),

  lesson(
    "safe-crud", "Create, read, update and delete a record",
    "Practice the four common operations behind a REST resource.", ["CRUD", "RETURNING", "DML"],
    [
      ["dml-and-dql", "Trace one temporary book", `Imagine an editor adding a title, correcting its stock and removing the draft. Run this whole block together. BEGIN groups the changes and ROLLBACK discards them.` + sql(`
BEGIN;
INSERT INTO books (id, title, available)
VALUES (40, 'Java Testing', 2) RETURNING id;

SELECT title FROM books WHERE id = 40;

UPDATE books SET available = available + 1
WHERE id = 40 RETURNING available;

DELETE FROM books WHERE id = 40 RETURNING title;
ROLLBACK;`) + "\n\nThe four outputs are 40, Java Testing, 3 and Java Testing. RETURNING shows the affected row without a second query."],
      ["scope", "Check the affected rows", `Before changing data, try a SELECT with the same WHERE condition in your practice database. An UPDATE without WHERE targets every row.

For one book ID, a change should affect at most one row. An update that affects zero rows can still be valid SQL. The service must decide how to report that outcome.`],
    ],
    "What happens if you delete book 20 while its reservations still exist?",
    "The foreign key blocks the deletion. Keeping old reservations is often useful, so a real catalog might mark the title as retired and hide it from new searches.",
  ),

  lesson(
    "design-normalization", "Design relationships without duplicate facts",
    "Understand one-to-many, many-to-many and the first three normal forms.", ["normalization", "schema design"],
    [
      ["relationships", "Draw the links", `One reader can have many reservations. Each reservation belongs to one reader. A second one-to-many link connects books to reservations. Together they represent a many-to-many relationship between readers and titles.

If you need to know which physical copy came back damaged, the current count is insufficient. Add a copies table with a unique barcode per copy and reference the copy from each loan.`],
      ["database-normalization", "Fix three common design mistakes", `- **First normal form**. A field containing "10,20" makes individual book IDs difficult to validate. Store one reservation per row.
- **Second normal form**. Imagine a favorites table keyed by reader_id and book_id together. The book title depends only on book_id. Keep the title in books.
- **Third normal form**. If a reader belongs to a branch, store its name in branches. Keep only branch_id in readers so one rename updates one place.

For historical receipts, the price paid is a fact about that purchase. Store it even if the current catalog price changes.`],
    ],
    "Two friends share a name. Would you group their reservations by name?",
    "Group by reader ID. Names can change or match. A stable ID keeps each reader's history separate.",
  ),

  lesson(
    "intermediate-sql-joins-aggregations", "Join readers, books and reservations",
    "Build a readable booking history from three tables.", ["INNER JOIN", "LEFT JOIN", "aggregation"],
    [
      ["mastering-joins", "Replace IDs with names", `An INNER JOIN pairs rows when the ON condition matches. Start with a reservation. Follow reader_id to get a name and book_id to get a title.` + sql(`
SELECT r.name, b.title
FROM reservations AS x
JOIN readers AS r ON r.id = x.reader_id
JOIN books AS b ON b.id = x.book_id
ORDER BY x.id;`) + `

| Reader | Title |
| --- | --- |
| Maya | Java Basics |
| Maya | SQL Lab |
| Ravi | SQL Lab |

Maya appears twice because one output row represents one reservation. Adding DISTINCT to hide repeated names could erase real activity.`],
      ["left-join", "Keep readers with no activity", `Start from readers and use LEFT JOIN. Every reader survives. Missing reservation fields are NULL. GROUP BY collects each reader's rows into a group and COUNT counts the matching IDs.` + sql(`
SELECT r.id, r.name, count(x.id) AS bookings
FROM readers r
LEFT JOIN reservations x ON x.reader_id = r.id
GROUP BY r.id, r.name ORDER BY r.id;`) + "\n\nMaya has 2, Ravi has 1 and Isha has 0. COUNT(*) would count Isha's placeholder row as 1."],
    ],
    "Count only reservations for book 20 while keeping all three readers. Where does the filter go?",
    "Put it in ON. A WHERE condition on x.book_id would discard the row with NULL for Isha. Expect 1, 1 and 0." + sql(`
SELECT r.name, count(x.id)
FROM readers r LEFT JOIN reservations x
  ON x.reader_id = r.id AND x.book_id = 20
GROUP BY r.id, r.name ORDER BY r.id;`),
  ),

  lesson(
    "grouping-and-having", "Count bookings and summarize stock",
    "Learn when to filter individual rows and when to filter groups.", ["GROUP BY", "HAVING", "SUM"],
    [
      ["aggregations", "Choose what you count", `The catalog has three titles. Only two titles have stock. A dashboard may need both the number of available titles and the number of available copies.` + sql(`
SELECT count(*) AS titles, sum(available) AS copies,
       max(available) AS largest_stock
FROM books WHERE available > 0;`) + "\n\nThe result is 2 titles, 3 copies and a maximum of 2. COUNT returns zero for an empty input. SUM returns NULL, so use COALESCE(sum(available), 0) when zero is the intended display."],
      ["groups", "Find popular books", `WHERE filters individual reservations by date. GROUP BY makes one group per book. HAVING then asks which groups are large enough.` + sql(`
SELECT book_id, count(*) AS bookings
FROM reservations
WHERE reserved_at >= '2026-01-03 00:00+00'
GROUP BY book_id
HAVING count(*) >= 2;`) + "\n\nBook 20 has two qualifying bookings. You cannot use WHERE count(*) >= 2 at this query level because the groups do not yet exist when WHERE runs."],
    ],
    "Which reader reserved at least two different titles across all dates?",
    "Maya, reader 1. COUNT(DISTINCT book_id) counts a repeated title only once." + sql(`
SELECT reader_id FROM reservations
GROUP BY reader_id HAVING count(DISTINCT book_id) >= 2;`),
  ),

  lesson(
    "exists-and-sets", "Find missing matches and combine results",
    "Use EXISTS for yes-or-no questions and set operations for lists.", ["subquery", "EXISTS", "UNION"],
    [
      ["subqueries", "Find readers who never booked", `A subquery is a query inside another query. Here the inner query refers to the reader being considered. EXISTS asks whether at least one match exists. NOT EXISTS keeps readers with no match.` + sql(`
SELECT r.name FROM readers r
WHERE NOT EXISTS (
  SELECT 1 FROM reservations x WHERE x.reader_id = r.id
);`) + "\n\nIsha is the only result. SELECT 1 works because only the presence of a row matters. A NOT IN list containing NULL can make comparisons unknown."],
      ["set-operations", "Combine two lists of readers", `UNION stacks compatible results and removes duplicate rows. UNION ALL keeps every occurrence. INTERSECT keeps matches in both lists. EXCEPT keeps rows unique to the first list.` + sql(`
SELECT reader_id FROM reservations WHERE book_id = 10
INTERSECT
SELECT reader_id FROM reservations WHERE book_id = 20;`) + "\n\nOnly Maya, ID 1, reserved both books. Each side returns one column with the same type."],
    ],
    "Which reader reserved book 20 but never reserved book 10?",
    "Ravi, ID 2. Order matters with EXCEPT." + sql(`
SELECT reader_id FROM reservations WHERE book_id = 20
EXCEPT
SELECT reader_id FROM reservations WHERE book_id = 10;`),
  ),

  lesson(
    "advanced-sql-window-functions-cte", "Find the latest booking per reader",
    "Break a report into steps with a common table expression and a window function.", ["CTE", "ROW_NUMBER", "window functions"],
    [
      ["window-functions", "Number each reader's reservations", `GROUP BY would collapse a reader's rows. A window function calculates across related rows while keeping each reservation visible. PARTITION BY starts a fresh sequence for every reader.` + sql(`
SELECT reader_id, book_id,
  row_number() OVER (
    PARTITION BY reader_id ORDER BY reserved_at DESC, id DESC
  ) AS position
FROM reservations ORDER BY reader_id, position;`) + "\n\nFor Maya, SQL Lab gets 1 and Java Basics gets 2. Ravi's SQL Lab gets 1. The ID breaks ties when timestamps match. The outer ORDER BY controls how the final rows appear."],
      ["common-table-expressions", "Keep the first row in each group", `WITH gives an intermediate query a name for one statement. This is a common table expression, or CTE. An outer query can filter the row numbers after they have been calculated.` + sql(`
WITH ranked AS (
  SELECT reader_id, book_id,
    row_number() OVER (
      PARTITION BY reader_id ORDER BY reserved_at DESC, id DESC
    ) AS pos
  FROM reservations
)
SELECT reader_id, book_id FROM ranked
WHERE pos = 1 ORDER BY reader_id;`) + "\n\nThe result contains (1, 20) and (2, 20). A reader without bookings has no row to rank."],
    ],
    "How would you return the earliest reservation for each reader?",
    "Change both DESC directions inside the window to ASC. Maya's first book becomes 10. Ravi's remains 20. Keep the tie-breaker for deterministic results.",
  ),

  lesson(
    "json-and-views", "Choose between columns, JSON and views",
    "Store optional metadata and reuse a query without duplicating live data.", ["JSONB", "views", "triggers"],
    [
      ["json", "Give optional facts a home", `A digital edition may have a file format while a printed edition has a cover type. JSONB can hold these varying details. Keep frequently joined IDs and stock as typed columns with constraints.` + sql(`
SELECT info ->> 'format' AS format,
       (info ->> 'pages')::integer AS pages
FROM (VALUES ('{"format":"PDF","pages":120}'::jsonb)) AS item(info);`) + "\n\nThe ->> operator extracts text. The cast converts the text 120 to an integer so numeric comparisons behave as intended. A missing key returns NULL."],
      ["views", "Reuse a live list of titles", `A view saves a query. A materialized view stores results that can become stale until refreshed. A trigger runs a function when a configured event occurs, such as an update. Avoid changing stock in both a trigger and the service.` + sql(`
BEGIN;
CREATE VIEW available_titles AS
  SELECT id, title FROM books WHERE available > 0;
SELECT title FROM available_titles ORDER BY id;
ROLLBACK;`) + "\n\nThe view returns Java Basics and SQL Lab. ROLLBACK removes the practice view."],
    ],
    "Would you rely on a report refreshed every hour to decide who gets the last copy?",
    "No. The report may be stale. Check the current stock as part of the write that reserves the copy.",
  ),

  lesson(
    "transactions-and-acid", "Save a reservation as one transaction",
    "Keep the stock count and reservation record consistent when a request fails.", ["transactions", "ACID", "RETURNING"],
    [
      ["transactions", "Make two changes succeed together", `Isha wants the last copy of Java Basics. Reducing stock without recording the reservation loses a copy. Inserting a reservation without reducing stock can oversell it.

BEGIN opens a transaction. UPDATE returns the book ID only when it removed a copy. The INSERT reads those returned IDs. If the update matched nothing, the insert receives zero rows.` + sql(`
BEGIN;
WITH taken AS (
  UPDATE books SET available = available - 1
  WHERE id = 10 AND available > 0
  RETURNING id
)
INSERT INTO reservations (reader_id, book_id)
SELECT 3, id FROM taken RETURNING reader_id, book_id;

SELECT available FROM books WHERE id = 10;
ROLLBACK;
SELECT available FROM books WHERE id = 10;`) + "\n\nExpect (3, 10), then 0 inside the transaction and 1 after rollback. A real service commits a successful booking before returning success. Generated IDs can have gaps after rollback."],
      ["acid", "Connect ACID to the booking", `- **Atomicity** keeps both changes together on success or discards them together on failure.
- **Consistency** means valid data stays valid when the transaction respects business rules and constraints.
- **Isolation** controls what simultaneous requests observe.
- **Durability** means a committed booking survives a restart under normal durable settings.

[PostgreSQL transactions](https://www.postgresql.org/docs/17/tutorial-transactions.html)`],
    ],
    "Replace book 10 with book 30 throughout the block. How many reservations are inserted?",
    "Zero. API Design has no available copies. The UPDATE produces no rows, so the INSERT has nothing to save. Check the returned row count before reporting success.",
  ),

  lesson(
    "isolation-and-locks", "Handle two requests for the last copy",
    "Understand concurrent updates, isolation levels and deadlocks.", ["isolation", "locking", "deadlock"],
    [
      ["race", "Follow two requests", `Maya and Ravi both see a copy available. If both Java methods calculate 1 minus 1 and write zero, both could report success. Put the condition and arithmetic in the same SQL update.` + sql(`
BEGIN;
UPDATE books SET available = available - 1
WHERE id = 10 AND available > 0 RETURNING available;
ROLLBACK;`) + `

At PostgreSQL's default **Read Committed** level, if Maya's update is still open, Ravi's update waits. If Maya commits, PostgreSQL rechecks the condition. Stock is zero, so Ravi changes no rows. If Maya rolls back, Ravi can take the copy. This practice block rolls back so the sample stays reusable.`],
      ["isolation", "Pick a boundary for the work", `Read Committed gives each statement a fresh snapshot of committed data. Repeatable Read holds a stable snapshot across queries in a transaction. Serializable can reject a transaction if the combined outcome cannot match any serial order.

Use SELECT FOR UPDATE when you must lock existing rows before deciding what to change. For two books, lock rows in ascending ID order across all callers. Opposite orders can cause a deadlock where each waits for the other.

On a deadlock or serialization failure, roll back and retry the **whole transaction** with a bounded retry count. Keep email and network calls outside the retry loop. [Isolation examples](https://www.postgresql.org/docs/17/transaction-iso.html)`],
    ],
    "Would a synchronized Java method prevent two separate application servers from overselling?",
    "Each server has its own memory and lock. The conditional update protects the shared database row across both servers. Keep the reservation insert in the same transaction.",
  ),

  lesson(
    "database-architecture-optimization", "Read a query plan and design an index",
    "Measure the cost of a reader's booking history before changing the schema.", ["B-tree", "EXPLAIN", "indexes"],
    [
      ["explain-plan", "Ask PostgreSQL how it found the rows", `A sequential scan checks rows in the table. An index scan uses a separate lookup structure to locate candidates. EXPLAIN shows the estimated plan. EXPLAIN ANALYZE actually runs the statement. Start with a read-only query in the practice database.` + sql(`
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, reserved_at FROM reservations
WHERE reader_id = 1
ORDER BY reserved_at DESC, id DESC LIMIT 10;`) + "\n\nRead the scan first. Compare estimated rows with actual rows per loop. Look for an extra Sort and check how many buffers were hit in memory or read. Estimated cost units are different from elapsed milliseconds."],
      ["indexes", "Match the index to the request", `A B-tree keeps keys ordered. Put the reader first because we ask for one reader. Then order entries by time and ID so the first ten match the requested order.` + sql(`
BEGIN;
CREATE INDEX history_idx
ON reservations (reader_id, reserved_at DESC, id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, reserved_at FROM reservations
WHERE reader_id = 1
ORDER BY reserved_at DESC, id DESC LIMIT 10;
ROLLBACK;`) + "\n\nWith only three rows, scanning everything may still cost less. Compare on realistic test data before keeping the index. Every extra index consumes space and adds work to writes. [Reading query plans](https://www.postgresql.org/docs/17/using-explain.html)"],
    ],
    "Will this index provide the ten newest reservations across all readers in time order?",
    "Its leading key groups entries by reader, so it cannot directly supply global time order. For a frequent global feed, measure an index beginning with reserved_at and id.",
  ),

  lesson(
    "pagination", "Return history one page at a time",
    "Build stable pagination with a timestamp and a unique ID.", ["pagination", "cursor"],
    [
      ["first", "Give each row a stable position", `A list endpoint can return two items and a cursor identifying the last item. Sorting by time alone is ambiguous when two bookings share a timestamp. Sort by ID as a second key.` + sql(`
SELECT id, reserved_at FROM reservations
ORDER BY reserved_at DESC, id DESC LIMIT 2;`) + "\n\nThe first page contains IDs 3 and 2. Use the exact timestamp and ID of row 2 as the cursor."],
      ["next", "Continue after the cursor", `For descending order, the next item must have an earlier time or the same time with a smaller ID. PostgreSQL can compare these pairs directly.` + sql(`
SELECT id, reserved_at FROM reservations
WHERE (reserved_at, id) < ('2026-01-03 10:00+00', 2)
ORDER BY reserved_at DESC, id DESC LIMIT 2;`) + "\n\nOnly ID 1 remains. Keep identical filters on every page, including the authenticated reader in a personal history endpoint. Always bind cursor values as parameters."],
    ],
    "A newer reservation arrives after page one. Why could OFFSET 2 repeat an item?",
    "The new item shifts the old second item into third place. Skipping two rows returns it again. The cursor continues after the previously seen pair. Changes to the ordering fields can still move items.",
  ),

  lesson(
    "jdbc-and-connection-pools", "Read PostgreSQL from a Java service",
    "Use a prepared statement, map a result and release the connection.", ["JDBC", "connection pool", "Java"],
    [
      ["pool", "Borrow a connection for one operation", `A Java **DataSource** supplies database connections. A pool keeps connections ready for reuse. Each borrowed connection occupies one slot until returned. If all slots are busy, another request waits or times out.

Use Java 21 with a PostgreSQL JDBC driver and a DataSource configured for the practice database. This repository method accepts that DataSource from its caller.`],
      ["jdbc", "Keep SQL and input separate", `The question mark is a placeholder. setInt binds the ID as data. The first parameter is numbered 1. The result cursor starts before the first row, so call next() before reading a column.

\`\`\`java
import java.sql.*;
import java.util.OptionalInt;
import javax.sql.DataSource;

class BookRepository {
    static OptionalInt stock(DataSource db, int id) throws SQLException {
        String sql = "SELECT available FROM books WHERE id = ?";
        try (Connection c = db.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rows = ps.executeQuery()) {
                if (!rows.next()) return OptionalInt.empty();
                return OptionalInt.of(rows.getInt("available"));
            }
        }
    }
}
\`\`\`

Book 30 returns a present zero. Book 99 returns an empty result. A database failure throws SQLException. Treating all three as zero would hide outages.

Try-with-resources closes the result, statement and connection even on errors. With a pool, closing the connection normally returns it for reuse. [JDBC prepared statements](https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html)`],
    ],
    "Three application instances each allow ten pooled connections. How many database sessions might they use together?",
    "Up to 30 for those pools. Leave capacity for other clients and administration. Measure time spent waiting for a connection before increasing a pool. A slow query can hold every slot.",
  ),

  lesson(
    "orm-query-count", "Spot the N+1 query problem in Spring",
    "Reduce database round trips when a Java page displays related records.", ["Spring Data JPA", "N+1", "projection"],
    [
      ["count", "Count statements for one request", `Suppose a service loads 50 readers with one query. A loop then calls a repository once per reader to count reservations. This sends 51 queries. The first loads the list and the next 50 load related facts.

Lazy loading in an object-relational mapper can cause the same pattern when code first accesses an unloaded collection. Check the SQL issued for one request in development. Avoid logging personal values.`],
      ["projection", "Return only the fields the page uses", `A projection is a small result shaped for the screen. A Spring Data repository can map this native SQL to an interface with getName() and getBookings() methods. Use a long for the count.` + sql(`
SELECT r.name AS name, count(x.id) AS bookings
FROM readers r LEFT JOIN reservations x ON r.id = x.reader_id
GROUP BY r.id, r.name ORDER BY r.id;`) + "\n\nOne statement supplies all three rows, including Isha with zero. For large lists, limit the readers first and aggregate only the requested page."],
    ],
    "Would adding an index on reader_id alone turn the loop into one query?",
    "No. Each lookup might be quicker, but the service still sends 51 statements. Check both statement count and elapsed time after changing the query.",
  ),

  lesson(
    "migrations-and-recovery", "Change a live schema without losing data",
    "Plan a compatible migration, a backfill and a recovery check.", ["migration", "backfill", "backup"],
    [
      ["expand", "Let old and new code coexist", `Suppose the library wants a display name. Removing name immediately would break older Java instances that still read it. First add an optional column. During the transition, new code can read COALESCE(display_name, name) and write both fields.

A **backfill** supplies the missing values for existing rows. Try the simplified migration in the practice database.` + sql(`
BEGIN;
ALTER TABLE readers ADD COLUMN display_name text;
UPDATE readers SET display_name = name WHERE display_name IS NULL;
SELECT count(*) AS missing FROM readers WHERE display_name IS NULL;
ALTER TABLE readers ALTER COLUMN display_name SET NOT NULL;
ROLLBACK;`) + "\n\nThe count should be zero. ROLLBACK restores the original structure. In production, wait until every writer supplies the new value before enforcing NOT NULL."],
      ["recover", "Verify that recovery works", `Keep versioned changes in a migration tool such as Flyway. On large tables, check lock duration in staging and backfill in small batches. Remove old columns only after older clients are retired and rollback needs are understood.

A backup is a saved copy. A replica follows changes and may also replay an accidental deletion. Restore a backup into a separate test database, check row counts and constraints, then run a known booking query. Record the recovery time and the newest restored event. [PostgreSQL backups](https://www.postgresql.org/docs/17/backup-dump.html)`],
    ],
    "The old application still inserts readers without display_name. Which step must wait?",
    "Wait to require a value. Otherwise a valid request from an older instance can fail. Finish updating writers, repeat the backfill and verify no missing values remain.",
  ),

  lesson(
    "reservation-api-project", "Build and test a reservation endpoint",
    "Combine SQL, Java and HTTP in one small backend project.", ["API", "integration testing", "idempotency"],
    [
      ["contract", "Define the request and response", `Build **POST /books/10/reservations** for the signed-in reader. Take the reader ID from the authenticated session. Reject invalid IDs before opening the transaction. Use the practice data where Isha is reader 3.

For this exercise, both missing and unavailable books return HTTP 409 with a generic unavailable message. A successful response returns HTTP 201 with the new reservation ID. Document that choice for clients.`],
      ["service", "Let the database decide who gets a copy", `Add this method to BookRepository from the JDBC lesson. Call it with a fresh connection in auto-commit mode. PostgreSQL executes the entire statement as one transaction. The try block closes the result before returning. If the service needs more writes, use a single explicit transaction for all of them.

\`\`\`java
static OptionalInt reserve(Connection c, int readerId, int bookId)
        throws SQLException {
    String sql = """
        WITH taken AS (
          UPDATE books SET available = available - 1
          WHERE id = ? AND available > 0 RETURNING id
        )
        INSERT INTO reservations (reader_id, book_id)
        SELECT ?, id FROM taken RETURNING id
        """;
    try (PreparedStatement ps = c.prepareStatement(sql)) {
        ps.setInt(1, bookId);
        ps.setInt(2, readerId);
        try (ResultSet rows = ps.executeQuery()) {
            return rows.next() ? OptionalInt.of(rows.getInt(1))
                               : OptionalInt.empty();
        }
    }
}
\`\`\`

Map a present ID to success and an empty result to unavailable. Handle database exceptions separately. The caller owns the connection and must close it.`],
      ["tests", "Check the stored result", `Use a fresh copy of the practice data for each test. Run competing requests on separate connections.

| Test | Expected result |
| --- | --- |
| Isha reserves 10 | One new row and zero copies left |
| Isha reserves 30 | No new row and zero copies left |
| Two readers race for 10 | One success and one conflict |
| Unknown reader 99 reserves 10 directly in the repository | Foreign key error and stock stays at one |

After the first test, check both tables in the same query.` + sql(`
SELECT b.available, count(x.id) AS isha_bookings
FROM books b LEFT JOIN reservations x
  ON x.book_id = b.id AND x.reader_id = 3
WHERE b.id = 10 GROUP BY b.id, b.available;`) + "\n\nExpect 0 and 1 after success. The untouched practice database returns 1 and 0."],
    ],
    "A client reserves book 20, loses the response and retries. The book had two copies. Can the current method create two reservations?",
    "Yes. The stock guard prevents negative inventory. It cannot recognize a repeated request. For retry-safe behavior, accept a request key, enforce uniqueness per reader and key in the database, and save the result in the same transaction. On a repeat, verify that the book matches and return the original result. Test that stock decreases only once.",
  ),
];
