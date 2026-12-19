// Run with npm run test:java. This integration check compiles only checked-in fixtures.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { javaExercises, javaFile } = require("../src/features/practice/exercises/java.ts");
const { javaSolutions } = require("../src/features/practice/exercises/javaSolutions.ts");
const { javaResults, passed, testsFor } = require("../src/features/practice/runner/results.ts");

async function verify() {
  // Provide the worker messaging and filesystem-backed assets in this isolated Node process.
  const dist = path.dirname(require.resolve("@live-codes/java-wasm"));
  const assets = path.join(dist, "teavm") + path.sep;
  global.self = global;
  global.fetch = async url => {
    assert.equal(path.dirname(url), path.normalize(assets).slice(0, -1));
    return new Response(fs.readFileSync(url), { headers: { "Content-Type": "application/wasm" } });
  };
  let result;
  global.postMessage = message => { if (message.type !== "progress") result = message; };
  await import(pathToFileURL(path.join(dist, "worker-java.js")).href);
  await self.onmessage({ data: { cmd: "init", baseUrl: assets } });
  assert.equal(result.type, "initialized", result.error);

  async function run(exercise, code) {
    const marker = "BS-test:";
    const source = javaFile(code, exercise.tests, marker);
    result = undefined;
    await self.onmessage({ data: { cmd: "run", source } });
    assert.equal(result.type, "result");
    return javaResults(exercise.tests, marker, result);
  }

  for (const [id, exercise] of Object.entries(javaExercises)) {
    const report = await run(exercise, javaSolutions[id]);
    assert.ok(passed(report), id + ": " + JSON.stringify(report));
    console.log(id, report.cases.length, "passed");
  }

  const problem = javaExercises["first-repeat"];
  const overfit = "static int firstReplay(int[] ids) { return ids.length == 4 ? 8 : -1; }";
  assert.ok(passed(await run(testsFor(problem, "run"), overfit)));
  assert.equal(passed(await run(problem, overfit)), false);
  assert.match((await run(problem, "invalid code!")).error, /Compilation failed/);
  const runtime = await run(problem, problem.starter);
  assert.equal(runtime.cases[0].status, "error");
  console.log("Wrong answer, compilation and runtime failures checked.");
}

verify().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
