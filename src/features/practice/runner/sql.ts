// PostgreSQL may return bigint for COUNT. Compare cells without losing row boundaries.
export function matchesRows(rows: unknown[][], expected: number[][]) {
  return rows.length === expected.length && rows.every((row, index) =>
    row.length === expected[index].length && row.every((value, column) =>
      (typeof value === "number" || typeof value === "bigint") &&
      String(value) === String(expected[index][column])
    )
  );
}

export function formatRows(rows: unknown[][]) {
  return rows.map(row => row.map(value => value === null ? "NULL" : String(value)).join(" | ")).join("\n") || "(no rows)";
}
