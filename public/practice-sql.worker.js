// A new worker owns a disposable database for each Run. No application data or API.
import { PGlite } from "./practice-db/index.js";

self.onmessage = async ({ data: { query, cases } }) => {
  try {
    const db = new PGlite();
    const results = [];
    for (const test of cases) {
      await db.exec(test.setup);
      await db.exec("BEGIN READ ONLY");
      const { rows } = await db.query(query, [], { rowMode: "array" });
      await db.exec("ROLLBACK");
      results.push(rows.slice(0, 25));
    }
    self.postMessage({ results });
  } catch (error) {
    self.postMessage({ error: error.message || "The query could not run." });
  }
};
