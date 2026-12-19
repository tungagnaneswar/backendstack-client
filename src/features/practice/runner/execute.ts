import { javaFile } from "./java";
import { javaResults, sqlResults, type Report, type Runnable } from "./results";

// One worker per attempt. Terminating the worker also stops a non-returning program.
export function execute(exercise: Runnable, code: string, signal: AbortSignal): Promise<Report> {
  return new Promise((resolve, reject) => {
    const worker = exercise.kind === "java"
      ? new Worker("/practice-java.worker.js")
      : new Worker("/practice-sql.worker.js", { type: "module" });
    const marker = "BS-" + crypto.getRandomValues(new Uint32Array(2)).join("-") + ":";
    const timeout = setTimeout(() => fail("Time limit exceeded. Check loops and query size, then retry."), 45000);

    function cancel() {
      fail("Stopped.");
    }

    function cleanup() {
      worker.terminate();
      clearTimeout(timeout);
      signal.removeEventListener("abort", cancel);
    }

    function fail(message: string) {
      cleanup();
      reject(new Error(message));
    }

    function complete(report: Report) {
      cleanup();
      resolve(report);
    }

    signal.addEventListener("abort", cancel, { once: true });
    worker.onerror = () => fail("The runtime could not load. Check your connection and browser support.");
    worker.onmessageerror = () => fail("The runtime returned an unreadable result.");
    worker.onmessage = ({ data }) => {
      try {
        if (exercise.kind === "sql") {
          if (data.error) complete({ cases: [], error: "SQL error\n" + data.error });
          else complete(sqlResults(exercise, data.results));
          return;
        }
        if (data.type === "init-error") {
          fail("Java could not start. Use a browser with WebAssembly GC support or download Main.java.");
        } else if (data.type === "initialized") {
          worker.postMessage({ cmd: "run", source: javaFile(code, exercise.tests, marker) });
        } else if (data.type === "result") {
          complete(javaResults(exercise.tests, marker, data));
        }
      } catch (error) {
        fail(error instanceof Error ? error.message : "Unable to read the results.");
      }
    };

    if (exercise.kind === "java") {
      worker.postMessage({ cmd: "init", baseUrl: new URL("/practice-java/teavm/", location.origin).href });
    } else {
      worker.postMessage({ query: code, cases: exercise.cases });
    }
  });
}
