import type { Exercise } from "./exercises";

// The original SQL catalog stores a query alone. Lab solutions prepend a
// paragraph of reasoning, separated from the reference by a blank line.
export function solutionParts(solution: string, exercise: Exercise) {
  if (exercise.kind === "java") {
    const code = exercise.reference;
    const explanation = code && solution.endsWith(code)
      ? solution.slice(0, -code.length).trimEnd()
      : solution;
    return { explanation, code };
  }
  if (exercise.kind === "sql") {
    const text = solution.trim();
    if (/^(SELECT|WITH)\b/i.test(text)) return { explanation: "", code: text };
    const split = text.search(/\r?\n\r?\n(?=SELECT\b|WITH\b)/i);
    if (split !== -1) {
      return { explanation: text.slice(0, split), code: text.slice(split).trimStart() };
    }
    return { explanation: "", code: text };
  }
  return { explanation: solution, code: "" };
}
