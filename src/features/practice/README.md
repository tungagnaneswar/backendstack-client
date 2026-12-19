# Practice

The server components read published content from `/api/catalog/practice` and `/api/catalog/practice/:track/:id`. Start with `Practice.tsx` for the searchable list. Each title opens
`/practice/[track]/[problem]`. The route validates both segments and builds
previous and next links from the catalog order.

| File | Responsibility |
| --- | --- |
| `catalog.ts` | List filters, URLs and response types |
| `problems.ts` | Initial import and test fixtures only |
| `exercises/index.ts` | Exercise fixtures for import and regression tests |
| `ProblemDescription.tsx` | Description, two worked examples, constraints and independently expandable hints |
| `ProblemPage.tsx` | Problem navigation, hint, solution and personal progress |
| `Workbench.tsx`, `useDraft.ts` | Load and save a versioned account draft or a local guest draft per problem ID |
| `CodeEditor.tsx` | CodeMirror lifecycle and language selection |
| `TestRunner.tsx` | Run, Submit, Stop, case selection and marking a passing submission solved |
| `runner/execute.ts` | Start a worker, handle messages and terminate on stop or timeout |
| `runner/results.ts` | Select cases and interpret expected outputs, diagnostics and console logs |
| `Checks.tsx` | Download a Java file or show a framework review checklist |

## From the editor to a result

1. **Run** selects the first two cases. **Submit** selects every case. Both use the current draft.
2. A fresh worker loads Java or PostgreSQL. Editing the draft or leaving the problem cancels the attempt. Stop and the 45-second deadline also terminate the worker.
3. The Java worker compiles a generated Main class. Each test emits a marked line with its name, status, expected value and actual value. Other output appears in the console. SQL creates fresh tables per fixture and compares rows in order, including the column count.
4. Only a passing Submit automatically marks the problem solved. Learners can also maintain their own checklist. Signed-in learners save versioned drafts, personal solves and run or submit results through `/api/learning`. Guests keep their drafts and checklist on this browser. Account drafts never replace guest work automatically.

## Publish a problem

1. Use a stable ID in PostgreSQL `practice_problems`. Link a track and include company attribution, topics and a resource URL.
2. Create an unpublished `problem_versions` row. Include two explained examples, constraints, two hints, the solution and starter. Add review criteria for framework exercises.
3. Insert `practice_cases` in order. The first two match the examples. Store Java expressions and their expected expressions or SQL fixtures and expected rows. Keep results within the 25-row display cap.
4. Test the exercise, then set the revision's `published_at` and the problem's `is_published` together. Published revisions are immutable. Create a new revision for changes. Never rerun the initial import to publish edits.
5. Run `npm test`, `npm run test:java`, `npm run lint` and `npm run build`. Check the page with a wrong answer, a passing submission, Stop, a page reload and an edit during a run.

## Deployment and limits

Use `npm run dev` or `npm run build` after installation. The pre-scripts copy the pinned Java engine and PGlite, including licenses, into ignored directories under `public/`. Deploy the public directory with the app. Serve .wasm files as application/wasm. The Java worker uses the message protocol of the pinned @live-codes/java-wasm release. Retest initialization and execution on upgrades.

The browser needs WebAssembly GC for Java. Browser Java has a limited class library, and local tests cannot establish thread safety. Use the Main.java download with a JDK for native concurrency testing. Spring Boot and Hibernate tasks require configured projects and use guided review.

These are learning checks. The browser receives the tests, answers and progress state. Do not use them as trusted assessment scores. Verified assessment would require server-owned cases and an isolated grading service with resource limits. Never run learner code directly in the API process or connect it to the application database.
