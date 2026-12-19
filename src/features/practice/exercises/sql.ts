export type SqlCase = {
  name: string;
  setup: string;
  expected: number[][];
};

export type SqlExercise = {
  kind: "sql";
  starter: string;
  cases: SqlCase[];
};

// Use separate table data for each case so returning the example literally fails.
function exercise(schema: string, starter: string, cases: SqlCase[]): SqlExercise {
  return {
    kind: "sql",
    starter,
    cases: cases.map(test => ({ ...test, setup: schema + "\n" + test.setup })),
  };
}

export const sqlExercises: Record<string, SqlExercise> = {
  "in-stock": exercise(
    "DROP TABLE IF EXISTS products; CREATE TABLE products(id int, stock int);",
    "SELECT id\nFROM products\n-- Filter and order the products\n;",
    [
      { name: "Tied stock", setup: "INSERT INTO products VALUES (1,0),(2,4),(3,4),(4,NULL);", expected: [[2],[3]] },
      { name: "Highest stock first", setup: "INSERT INTO products VALUES (1,1),(2,0),(3,7),(4,-1);", expected: [[3],[1]] },
      { name: "No stock", setup: "INSERT INTO products VALUES (7, NULL),(4,0);", expected: [] },
      { name: "Ties with unsorted IDs", setup: "INSERT INTO products VALUES (8,3),(2,3),(3,1),(7,5);", expected: [[7],[2],[8],[3]] },
      { name: "Single item", setup: "INSERT INTO products VALUES (99,1);", expected: [[99]] },
    ]),
  "popular-songs": exercise(
    "DROP TABLE IF EXISTS plays; CREATE TABLE plays(track_id int, user_id int);",
    "SELECT track_id\nFROM plays\n-- Count distinct listeners per track\n;",
    [
      { name: "Duplicate plays", setup: "INSERT INTO plays VALUES (5,1),(5,1),(5,2),(6,1);", expected: [[5,2]] },
      { name: "Several tracks", setup: "INSERT INTO plays VALUES (9,2),(9,4),(9,6),(1,1),(1,2),(4,3),(4,3);", expected: [[1,2],[9,3]] },
      { name: "No listeners", setup: "", expected: [] },
      { name: "Only replays", setup: "INSERT INTO plays VALUES (1,7),(1,7),(2,7);", expected: [] },
      { name: "Many listeners", setup: "INSERT INTO plays VALUES (7,2),(7,3),(7,4),(7,5),(7,2);", expected: [[7,4]] },
    ]),
  "quiet-authors": exercise(
    "DROP TABLE IF EXISTS members, posts; CREATE TABLE members(id int); CREATE TABLE posts(author_id int);",
    "SELECT id\nFROM members\n-- Exclude members who posted\n;",
    [
      { name: "Anonymous posts", setup: "INSERT INTO members VALUES (1),(2),(3); INSERT INTO posts VALUES (1),(NULL),(3);", expected: [[2]] },
      { name: "No posts", setup: "INSERT INTO members VALUES (4),(1);", expected: [[1],[4]] },
      { name: "Everyone posted", setup: "INSERT INTO members VALUES (1),(2); INSERT INTO posts VALUES (1),(2);", expected: [] },
      { name: "Only anonymous posts", setup: "INSERT INTO members VALUES (8),(2); INSERT INTO posts VALUES (NULL);", expected: [[2],[8]] },
      { name: "Repeated posts", setup: "INSERT INTO members VALUES (9),(3),(1); INSERT INTO posts VALUES (3),(3),(NULL);", expected: [[1],[9]] },
    ]),
  "resume-position": exercise(
    "DROP TABLE IF EXISTS watches; CREATE TABLE watches(id int, user_id int, watched_at bigint);",
    "SELECT id, user_id\nFROM watches\n-- Keep only the latest event per user\n;",
    [
      { name: "Same timestamp", setup: "INSERT INTO watches VALUES (1,5,10),(2,5,10),(3,6,8);", expected: [[2,5],[3,6]] },
      { name: "Events out of order", setup: "INSERT INTO watches VALUES (3,2,20),(5,2,10),(8,1,12);", expected: [[8,1],[3,2]] },
      { name: "Empty history", setup: "", expected: [] },
      { name: "Single user", setup: "INSERT INTO watches VALUES (1,2,8),(2,2,5),(9,2,8);", expected: [[9,2]] },
      { name: "Shared times", setup: "INSERT INTO watches VALUES (5,3,7),(8,1,7),(9,2,7);", expected: [[8,1],[9,2],[5,3]] },
    ]),
  "consecutive-sales": exercise(
    "DROP TABLE IF EXISTS sales; CREATE TABLE sales(shop_id int, sold_on date);",
    "SELECT DISTINCT shop_id, sold_on\nFROM sales\n-- Group consecutive dates by shop\n;",
    [
      { name: "Multiple sales per day", setup: "INSERT INTO sales VALUES (7,'2026-01-01'),(7,'2026-01-01'),(7,'2026-01-02'),(7,'2026-01-04'),(7,'2026-01-05'),(7,'2026-01-06');", expected: [[7,3]] },
      { name: "Across years", setup: "INSERT INTO sales VALUES (2,'2026-12-31'),(1,'2026-12-31'),(2,'2027-01-01');", expected: [[1,1],[2,2]] },
      { name: "No orders", setup: "", expected: [] },
      { name: "Leap day", setup: "INSERT INTO sales VALUES (1,'2024-02-28'),(1,'2024-02-29'),(1,'2024-03-01');", expected: [[1,3]] },
      { name: "Independent shops", setup: "INSERT INTO sales VALUES (4,'2026-01-01'),(4,'2026-01-03'),(1,'2026-01-02'),(1,'2026-01-03');", expected: [[1,2],[4,1]] },
    ]),
};

export { formatRows, matchesRows } from "../runner/sql";
