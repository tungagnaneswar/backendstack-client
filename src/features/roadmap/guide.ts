import type { CourseTrack } from "@/shared/api/catalog";

export const phases = [
  { id: "java", name: "Java foundations", short: "Java", level: "Beginner", rows: [["setup"], ["language"], ["objects", "collections"], ["algorithms"]] },
  { id: "backend", name: "Build a backend", short: "Spring & SQL", level: "Intermediate", rows: [["sql", "web"], ["storage"], ["security", "tests"]] },
  { id: "systems", name: "Run it in production", short: "Production", level: "Advanced", rows: [["runtime", "delivery"], ["design"], ["events"]] },
  { id: "ai", name: "AI engineering", short: "AI engineering", level: "Applied", rows: [["assistant", "model"], ["retrieval"], ["evaluation"]] },
  { id: "interviews", name: "Interview practice", short: "Interviews", level: "Mock rounds", rows: [["coding", "architecture"], ["ownership"], ["mock"]] },
];

export type Step = {
  title: string;
  topics: string;
  goal: string;
  lessons: string[];
  links: [string, string][];
  task: string;
  question: string;
  answer: string;
};

const java = "https://dev.java/learn/";
const springAI = "https://docs.spring.io/spring-ai/reference/";
const interview = "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii";

const guide: Record<string, Step> = {
  setup: {
    title: "Your first program", topics: "JDK · Terminal · Git",
    goal: "Run Java from a terminal and save a working version you can come back to.",
    lessons: ["java/first-java-program", "java/jvm-vs-jre-vs-jdk"],
    links: [["Java setup guide", java], ["Git basics", "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F"]],
    task: "Install JDK 21. Write Library.java to print a book title and the number of copies. Run it with java Library.java, commit it to Git and reproduce the output from a clean checkout.",
    question: "What does the JDK give you beyond running a program?",
    answer: "Name a development tool such as javac. Explain how the compiler produces bytecode and how a JVM executes it.",
  },
  language: {
    title: "Java fundamentals", topics: "Types · Loops · Methods",
    goal: "Turn a business rule into small methods with predictable results.",
    lessons: ["java/variables-and-decisions", "java/arrays-loops-methods", "java/boolean-guards"],
    links: [["Practice Java", "/practice/java"]],
    task: "Write canReserve(copies, requested). Reject zero and negative requests. Test an empty shelf, an exact match and a request one over the limit.",
    question: "How would you find a bug that rejects the last copy?",
    answer: "Show the smallest failing input (1, 1), then inspect the comparison. Equality must be allowed for a positive request.",
  },
  objects: {
    title: "Object design", topics: "Classes · Interfaces · Errors",
    goal: "Keep invalid inventory states out of your code.",
    lessons: ["java/oop-concepts-in-java", "java/encapsulation-in-java", "java/interface-vs-abstract-class", "java/exception-handling-in-java"],
    links: [["Design a state machine", "/courses/lld/state-machine"]],
    task: "Model Book and Reservation. Hide the stock field and expose a reserve method. Make a second cancellation harmless and test that stock never goes negative.",
    question: "Why avoid a public setter for stock?",
    answer: "Show how a setter lets callers bypass the rule. Put validation and the state change together, then show a failing test for invalid input.",
  },
  collections: {
    title: "Collections", topics: "Generics · Maps · Streams",
    goal: "Choose a collection by the behavior your caller needs.",
    lessons: ["java/records-and-equality", "java/collections-and-generics", "java/lambdas-and-streams", "advanced-java/variance"],
    links: [["Remove playlist duplicates", "/practice/java/track-order"]],
    task: "Accept reader IDs 3, 1, 3, 2. Produce 3, 1, 2 in arrival order and a second report with counts per reader. Explain both choices of collection.",
    question: "Why can two equal-looking keys produce two entries?",
    answer: "Check equality and hashCode together. Explain why mutating a field used in hashing after insertion can make a key hard to look up.",
  },
  algorithms: {
    title: "Data structures & algorithms", topics: "Queues · Search · Graphs",
    goal: "Explain the cost of your solution before you optimize it.",
    lessons: ["dsa/waitlist", "dsa/hash-frequency", "dsa/binary-search", "dsa/pickup-hops"],
    links: [["Solve a graph problem", "/practice/dsa/network-distance"], ["More coding drills", "/practice/dsa"]],
    task: "Implement a first-in, first-out waitlist with fast duplicate checks. Then find the fewest transfers between two branches. Test a cycle and an unreachable branch.",
    question: "Why use breadth-first search for transfers?",
    answer: "When each hop costs the same, the queue explores increasing distances. Mark nodes when adding them. With adjacency lists, time is O(V + E).",
  },
  sql: {
    title: "PostgreSQL", topics: "Schema · Joins · Indexes",
    goal: "Store books, readers and reservations with rules the database can enforce.",
    lessons: ["databases/reservation-schema", "databases/types-and-constraints", "databases/intermediate-sql-joins-aggregations", "databases/database-architecture-optimization"],
    links: [["SQL practice", "/practice/sql"], ["PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html"]],
    task: "Create three related tables. Return every book with its active reservation count, including books with zero. Compare query plans before and after indexing the join key.",
    question: "Why might a LEFT JOIN still lose books?",
    answer: "A WHERE condition on the right table can reject unmatched rows. Move the active filter into the join and count a non-null reservation key.",
  },
  web: {
    title: "Spring Boot APIs", topics: "HTTP · REST · Validation",
    goal: "Trace a JSON request from the controller into a service and back.",
    lessons: ["java/http-request-response", "spring-core/wiring", "spring-boot/start-lab", "rest/create-contract", "java/spring-validation-errors"],
    links: [["Build the reservation API", "/project"], ["Spring REST guide", "https://spring.io/guides/gs/rest-service/"]],
    task: "Run the project with Maven. Implement POST /reservations using an in-memory store. Document a successful response, invalid quantity and a stock conflict with curl examples.",
    question: "What happens if the caller retries a successful POST?",
    answer: "A timeout can hide a successful write. Describe an idempotency key scoped to the caller, a unique constraint and what happens if the payload changes.",
  },
  storage: {
    title: "Reliable database writes", topics: "JDBC · Hibernate · Transactions",
    goal: "Protect the last copy when two readers reserve at once.",
    lessons: ["jdbc/bind-values", "hibernate/n-plus-one", "databases/isolation-and-locks", "spring-boot/rollback"],
    links: [["Fix a version conflict", "/practice/hibernate/version"], ["Reservation project", "/project"]],
    task: "Replace the memory store with PostgreSQL. Reserve the last copy from two concurrent clients. Verify one success, one conflict and no partial write after a forced failure.",
    question: "Why can reading stock before updating it fail?",
    answer: "Both readers can see the same value. Show an atomic conditional update and check the affected row count, or explain a version check and bounded retry.",
  },
  security: {
    title: "Access control", topics: "Identity · Roles · Ownership",
    goal: "Keep each reader’s reservations private, even when they know another ID.",
    lessons: ["spring-security/identity", "spring-security/permissions", "spring-security/csrf"],
    links: [["Spring Security reference", "https://docs.spring.io/spring-security/reference/"]],
    task: "Derive the reader from the authenticated session. Write tests for signed-out access, a different owner and the rightful owner. Check both read and cancel operations.",
    question: "Does signing in prove I can cancel a reservation?",
    answer: "Authentication establishes who you are. The server must also check the action and the specific resource against that identity.",
  },
  tests: {
    title: "Automated tests", topics: "JUnit · Mockito · Containers",
    goal: "Choose the cheapest test that can actually catch the bug.",
    lessons: ["testing/junit", "testing/mockito", "testing/testcontainers", "testing/competition"],
    links: [["Practice rollback", "/practice/spring-boot/rollback"], ["Spring Boot testing", "https://docs.spring.io/spring-boot/reference/testing/index.html"]],
    task: "Write a unit test for quantity, an HTTP test for invalid input and a PostgreSQL integration test for competing requests. Break the guard and confirm a test fails.",
    question: "Why might a mocked repository hide a production bug?",
    answer: "A mock follows your script. It cannot establish the database’s actual locking, constraints or transaction behavior. Reproduce those cases against a real engine.",
  },
  runtime: {
    title: "JVM & concurrency", topics: "Threads · Memory · Pools",
    goal: "Diagnose a slow request before increasing thread or pool counts.",
    lessons: ["java/virtual-threads-java-21", "concurrency/pool-budget", "jvm/retained-heap", "production/pool-exhaustion"],
    links: [["Replay an incident", "/debugging"], ["Practice a race condition", "/practice/java/stock-race"]],
    task: "Run concurrent reservations. Compare request latency, connection wait time and active connections. Record one hypothesis, one change and a second measurement.",
    question: "Will virtual threads fix a saturated database pool?",
    answer: "Cheap waiting does not add database capacity. Separate time waiting for a connection from query time and limit work to a sustainable level.",
  },
  delivery: {
    title: "Deploy & observe", topics: "Docker · CI/CD · Monitoring",
    goal: "Ship a build you can identify, monitor and roll back.",
    lessons: ["devops/container", "devops/health-checks", "devops/rollout", "production/release-failure"],
    links: [["Investigate a release", "/debugging"], ["Google SRE monitoring", "https://sre.google/sre-book/monitoring-distributed-systems/"]],
    task: "Build a Docker image in CI after tests pass. Deploy to a test environment with external configuration. Correlate a request ID across logs, inspect error rate and p95 latency, then rehearse rollback.",
    question: "When should a rollout stop?",
    answer: "Define a threshold and observation window before the release. Compare the new version with the previous one under similar traffic and describe your rollback trigger.",
  },
  design: {
    title: "System design", topics: "Capacity · Caching · Failure",
    goal: "Scale a popular catalog while keeping reservation writes correct.",
    lessons: ["system-design/capacity", "system-design/scaling-and-load-balancing", "redis/cache-aside", "redis/stampede", "microservices/timeout-budget"],
    links: [["Study service boundaries", "/courses/microservices/boundary"]],
    task: "Draw clients, load balancer, service, cache and database. Estimate peak reads and writes from stated assumptions. Show what happens when a popular cache key expires or a dependency stalls.",
    question: "Can the cache decide who gets the last copy?",
    answer: "Separate a possibly stale availability display from the authoritative write. Explain the database invariant and when to invalidate cached results.",
  },
  events: {
    title: "Distributed workflows", topics: "Kafka · Outbox · Retries",
    goal: "Send a confirmation even if the service fails after the reservation commits.",
    lessons: ["spring-boot/outbox-write", "kafka/outbox-pattern", "kafka/redelivery", "kafka/dead-letter-topics"],
    links: [["Retry an event", "/practice/spring-boot/retry-events"]],
    task: "Persist an event alongside the reservation. Stop the publisher after sending but before acknowledging. Replay the event and show how the same confirmation is suppressed.",
    question: "Where can a duplicate still come from?",
    answer: "The publisher can retry or a consumer can restart. Use a stable event ID, make processing idempotent and account for failure between an external effect and local bookkeeping.",
  },

  assistant: {
    title: "AI-assisted coding", topics: "Context · Review · Tests",
    goal: "Use a coding assistant as a reviewer while keeping control of the change.",
    lessons: ["java/test-boundaries", "testing/competition"],
    links: [["GitHub’s guidance on AI agents", "https://docs.github.com/en/copilot/responsible-use/agents"]],
    task: "Write a failing duplicate-request test first. Give an assistant a sanitized method and the expected behavior. Ask for two fixes, inspect the diff and run the tests. Document one suggestion you rejected and why.",
    question: "How do you know an AI-generated fix is correct?",
    answer: "Reproduce the fault independently. Check the smallest change, dependency assumptions and edge cases. Show a test that fails before the fix and passes afterward.",
  },
  model: {
    title: "Spring AI basics", topics: "Models · Tokens · Structured output",
    goal: "Add a read-only help endpoint to your Spring Boot service.",
    lessons: ["spring-boot/configuration", "rest/errors"],
    links: [["Spring AI introduction", springAI], ["ChatClient guide", springAI + "chatclient/index.html"]],
    task: "Start with a fake model response. Map a question to a typed reply containing a topic and a short answer. Reject invalid fields, set a timeout and return a help link on failure. Track latency and token use when you connect a model.",
    question: "Why validate output that already looks like JSON?",
    answer: "Valid syntax can still carry unknown topics, missing values or invented facts. Validate the schema and business rules. Keep decisions about permissions in the service.",
  },
  retrieval: {
    title: "Answers with sources", topics: "Embeddings · Vector search · RAG",
    goal: "Answer library policy questions with retrieval-augmented generation (RAG).",
    lessons: [],
    links: [["Spring AI retrieval guide", springAI + "rag/index.html"], ["Tool calling", springAI + "tools/index.html"]],
    task: "Split three public library policies into passages. Store each embedding with its source ID. Retrieve passages for a question, cite the supporting text and decline unsupported answers. Use a read-only lookup tool for live stock.",
    question: "Should a model answer “Is a copy available now?” from policy documents?",
    answer: "A policy explains the rules. Live availability must come from an authorized query. Test the difference with stale documents and a book that just sold out.",
  },
  evaluation: {
    title: "Evaluate & protect AI", topics: "Quality · Privacy · Cost",
    goal: "Decide whether a change improves the assistant before releasing it.",
    lessons: [],
    links: [["Spring AI evaluators", springAI + "evaluation/evaluators.html"], ["OWASP AI risks", "https://owasp.org/projects/top-10-for-large-language-model-applications"]],
    task: "Prepare 12 questions including ambiguous, unsupported and private requests. Add a document containing misleading instructions. Compare two versions on citation accuracy, correct refusals, latency and cost. Block unauthorized tool calls in Java.",
    question: "How do you isolate a bad answer?",
    answer: "Inspect the retrieved passages first. If the evidence is missing, investigate retrieval. If it is present, check the generated claims against it. Save the example as a regression case.",
  },
  coding: {
    title: "Coding & SQL round", topics: "Timed practice · Complexity",
    goal: "Solve a fresh problem aloud without hints before reviewing the solution.",
    lessons: ["dsa/binary-search", "databases/advanced-sql-window-functions-cte"],
    links: [["Java window problem", "/practice/dsa/spend-window"], ["SQL ranking drill", "/practice/sql/popular-songs"]],
    task: "Allow 25 minutes for Java and 15 for SQL. Clarify inputs, sketch a baseline and code the solution. Trace duplicate, empty and boundary inputs. Explain runtime and memory before looking at feedback.",
    question: "What changes if the input no longer fits in memory?",
    answer: "Identify the state you must retain. Discuss streaming, bounded windows or external storage, and explain whether your answer remains exact.",
  },
  architecture: {
    title: "Design round", topics: "Object design · Scale · Trade-offs",
    goal: "Walk an interviewer from a single class to a reliable service.",
    lessons: ["lld/contract", "lld/composition", "system-design/overload"],
    links: [["Review your project", "/project"], ["Question bank · Sign in", "/interview-prep"]],
    task: "Spend 35 minutes designing a ticket service. Clarify traffic, fairness and expiry. Draw the API, storage and request flow. Explain simultaneous purchases, retries and one failure mode. End with the simplest viable deployment.",
    question: "Which part would you split into a separate service first?",
    answer: "Start with a concrete scaling, ownership or reliability problem. Compare a simpler modular change and describe the failure modes introduced by a network boundary.",
  },
  ownership: {
    title: "Project & behavioral round", topics: "Decisions · Incidents · Communication",
    goal: "Use specific evidence from work you actually did.",
    lessons: ["production/latency", "production/tail-latency"],
    links: [["Debugging lab", "/debugging"], ["Amazon SDE interview guide", interview]],
    task: "Prepare two stories, one technical failure and one disagreement. Describe the situation, your responsibility, your action and the result. Label practice projects honestly. Include a test, trace or measurement you can show.",
    question: "Tell me about a decision you changed after seeing evidence.",
    answer: "Name your original assumption and the observation that challenged it. Explain your own contribution, the outcome and what you would change next time.",
  },
  mock: {
    title: "Full mock interview", topics: "Rehearse · Score · Repeat",
    goal: "Find the weakest part of your explanation and repeat that round.",
    lessons: [],
    links: [["Coding problems", "/practice"], ["AI voice interview · Sign in", "/interview-prep/voice"], ["Question bank · Sign in", "/interview-prep"]],
    task: "Record a 60-minute rehearsal with a peer or by yourself. Spend 20 minutes coding, 20 designing, 10 defending your AI feature and 10 on a project story. Score correctness, trade-offs, testing and clarity from 0 to 2. Repeat the lowest area with a new prompt.",
    question: "What counts as a strong result?",
    answer: "Use 0 for missing, 1 for needing a hint and 2 for demonstrating it unaided. Bring a runnable project, a diagram and a short failure analysis. Compare your next attempt with your own baseline.",
  },
};

export const steps = phases.flatMap(phase => phase.rows.flat().map(id => ({ ...guide[id], id, phase })));
export type RoadStep = typeof steps[number];

export function lessonNames(courses: CourseTrack[]) {
  const wanted = new Set(steps.flatMap(step => step.lessons));
  return Object.fromEntries(courses.flatMap(course => course.lessons.flatMap(lesson => {
    const key = course.slug + "/" + lesson.slug;
    return wanted.has(key) ? [[key, lesson.title]] : [];
  }))) as Record<string, string>;
}

export function readChecks(value: string | null): string[] {
  try {
    const parsed = JSON.parse(value ?? "[]");
    return Array.isArray(parsed) ? steps.filter(step => parsed.includes(step.id)).map(step => step.id) : [];
  } catch { return []; }
}

export function nextStep(done: string[]) {
  return steps.find(step => !done.includes(step.id));
}
