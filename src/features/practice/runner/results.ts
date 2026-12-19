import type { JavaCase, JavaExercise } from "../exercises/java";
import { javaImports } from "./java";
import type { SqlExercise } from "../exercises/sql";
import { formatRows, matchesRows } from "./sql";

export type Runnable = JavaExercise | SqlExercise;
export type Mode = "run" | "submit";
export type CaseResult = {
  name: string;
  input: string;
  expected: string;
  actual?: string;
  status: "pending" | "passed" | "failed" | "error";
};
export type Report = { cases: CaseResult[]; console?: string; error?: string };

export function testsFor(exercise: Runnable, mode: Mode): Runnable {
  if (mode === "submit") return exercise;
  if (exercise.kind === "sql") return { ...exercise, cases: exercise.cases.slice(0, 2) };
  return { ...exercise, tests: exercise.tests.slice(0, 2) };
}

export function preview(exercise: Runnable): CaseResult[] {
  if (exercise.kind === "sql") {
    return exercise.cases.map(test => ({
      name: test.name, input: test.setup, expected: formatRows(test.expected), status: "pending",
    }));
  }
  return exercise.tests.map(test => ({
    name: test.name, input: test.expression, expected: test.expected, status: "pending",
  }));
}

export function passed(report: Report) {
  return !report.error && report.cases.length > 0 && report.cases.every(test => test.status === "passed");
}

export function sqlResults(exercise: SqlExercise, rows: unknown[][][]): Report {
  if (rows.length !== exercise.cases.length) return { cases: [], error: "Incomplete database results." };
  const cases = preview(exercise).map<CaseResult>((test, i) => ({
    ...test,
    actual: formatRows(rows[i]),
    status: matchesRows(rows[i], exercise.cases[i].expected) ? "passed" : "failed",
  }));
  return { cases };
}

type JavaOutput = { ok: boolean; stdout?: string; stderr?: string; error?: string; runMs?: number };

export function javaResults(tests: JavaCase[], marker: string, output: JavaOutput): Report {
  const stdout = output.stdout ?? "";
  const diagnostic = output.stderr || output.error;
  if (!output.ok) {
    const offset = javaImports.split("\n").length - 1;
    const message = diagnostic?.replace(/Main\.java:(\d+)/g, (_, n) =>
      Number(n) > offset ? "Editor line " + (Number(n) - offset) : "Main.java:" + n);
    return {
      cases: [],
      error: (output.runMs === undefined ? "Compilation failed" : "Runtime error") +
        (message ? "\n" + message.slice(0, 3000) : ". Check your method signature and Java library support."),
    };
  }

  // Learners can print debug output. Only records tagged by this run count as tests.
  const chunks = stdout.split(marker);
  let log = chunks.shift() ?? "";
  if (chunks.length !== tests.length) return { cases: [], error: "The program stopped before all checks finished." };
  const cases = tests.map<CaseResult>((test, index) => {
    const [record, ...debug] = chunks[index].split(/\r?\n/);
    log += debug.join("\n");
    const [status, name, expected, actual] = record.split("\t");
    if (name !== test.name || actual === undefined) {
      throw new Error("The program returned an incomplete test result.");
    }
    return {
      name, input: test.expression, expected, actual: actual.slice(0, 2000),
      status: status === "PASS" ? "passed" : status === "FAIL" ? "failed" : "error",
    };
  });
  return { cases, console: (log + (diagnostic || "")).trim().slice(0, 4000) };
}
