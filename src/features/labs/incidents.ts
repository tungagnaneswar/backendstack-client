export const incidents = [
  {
    id: "pool", label: "Slow request", title: "The five-second API",
    question: "The catalog takes five seconds at lunch. A trace shows an 80 ms query. Where would you change the code first?",
    trace: [
      "GET /books                  5,000 ms",
      "  acquire connection        4,900 ms",
      "  execute SELECT               80 ms",
      "  serialize response           20 ms",
      "",
      "pool active  10 / 10     idle  0",
      "10 other requests hold connections",
      "while waiting for a remote service"
    ],
    goal: "Return the catalog in under 250 ms.",
    options: [
      ["Add an index to reduce SQL time to 10 ms", "4,930 ms", "The query is faster, but the same 4,900 ms wait remains."],
      ["Release connections before the remote call", "110 ms", "Moving independent network work outside the transaction frees a slot. In this replay the wait drops to 10 ms. Confirm with pool wait times under load."],
      ["Double the request timeout", "5,000 ms", "The original request already finished. Waiting longer does nothing to reduce contention."]
    ],
    correct: 1, before: "5,000 ms", followUp: "Which two timings would you track separately on the next release?",
    resource: "/courses/production/pool-exhaustion", reading: "Connection pool exhaustion",
  },
  {
    id: "stock", label: "Last copy", title: "Two readers, one book",
    question: "Two service instances accept reservations for the final copy. Both requests succeed, yet the stock counter never goes negative.",
    trace: [
      "A   SELECT available → 1",
      "B   SELECT available → 1",
      "A   UPDATE books SET available = 0",
      "A   INSERT receipt 81    COMMIT",
      "B   UPDATE books SET available = 0",
      "B   INSERT receipt 82    COMMIT"
    ],
    goal: "Create one receipt and return one conflict.",
    options: [
      ["Add a lock inside each Java instance", "2 receipts", "Each instance holds a different lock. Both can still read the same stock."],
      ["Add a constraint that stock cannot be negative", "2 receipts", "Both writes store zero. The constraint accepts both values."],
      ["Decrement where stock is positive and check the affected row count in the same transaction", "1 receipt", "Only the first update changes a row. When the second updates zero rows, return a conflict without inserting a receipt."]
    ],
    correct: 2, before: "2 receipts", followUp: "What should happen if the receipt insert fails after the decrement?",
    resource: "/courses/java/atomic-inventory", reading: "Atomic inventory updates",
  },
  {
    id: "retry", label: "Duplicate order", title: "The order that arrived twice",
    question: "The client timed out and retried once with the same request key. The customer now has two orders.",
    trace: [
      "POST /orders   reader=7 key=k1",
      "DB COMMIT      order=901",
      "response lost  client timeout",
      "POST /orders   reader=7 key=k1",
      "DB COMMIT      order=902"
    ],
    goal: "Return the original order ID on every identical retry.",
    options: [
      ["Store a unique reader and request key with the order, then replay the recorded result", "1 order", "A durable unique key prevents a second insert. Check the request matches before replaying the first result. Reject key reuse with different details."],
      ["Generate a new key on every attempt", "2 orders", "The server cannot connect the retry to the original request."],
      ["Disable the checkout button after the first click", "2 orders", "A network retry can happen without a second click."]
    ],
    correct: 0, before: "2 orders", followUp: "How would you handle the same key with a different cart?",
    resource: "/courses/databases/retry-index", reading: "Retry keys and constraints",
  },
  {
    id: "orm", label: "Extra queries", title: "101 queries for 100 books",
    question: "The response needs every book title and its author’s name. Each book has a different author. The database starts with a cold cache.",
    trace: [
      "SELECT * FROM books           × 1",
      "SELECT * FROM author WHERE id = ?",
      "                             × 100",
      "",
      "for (Book book : books) {",
      "  show(book.getAuthor().getName());",
      "}"
    ],
    goal: "Fetch all 100 title and author pairs in one query.",
    options: [
      ["Index the author’s primary key again", "101 queries", "An index can affect the cost of each lookup. The loop still requests 100 authors."],
      ["Select book title and author name together with a join", "1 query", "A single projection includes both fields. Count SQL statements in an integration test to catch regressions."],
      ["Load authors in batches of 20", "6 queries", "Five batches improve the result, but the initial book query still runs separately."]
    ],
    correct: 1, before: "101 queries", followUp: "How would you handle a book with no assigned author?",
    resource: "/courses/hibernate/n-plus-one", reading: "Hibernate query counts",
  },
  {
    id: "rollback", label: "Partial write", title: "Stock fell without a receipt",
    question: "A Spring transaction catches an application exception before inserting the receipt. The API returns an error, but one copy disappears.",
    trace: [
      "@Transactional",
      "reserve() {",
      "  decrementStock();",
      "  try { validateReceipt(); }",
      "  catch (InvalidReceipt e) {",
      "    return FAILURE;",
      "  }",
      "  saveReceipt();",
      "}",
      "DB COMMIT    stock: 2 → 1"
    ],
    goal: "Leave both copies available when validation fails.",
    options: [
      ["Change the HTTP error status to 500", "1 copy left", "The status is set after the service returns. It cannot undo a committed update."],
      ["Add a rollback rule but still catch the exception and return normally", "1 copy left", "The transaction interceptor sees a normal return. The exception never reaches the rule."],
      ["Let an unchecked exception leave the transactional service and handle it in the controller", "2 copies left", "The exception crosses the transaction boundary. Spring’s default unchecked exception handling rolls back the decrement before the controller responds."]
    ],
    correct: 2, before: "1 copy left", followUp: "What should a separate database read show after the failed request?",
    resource: "/courses/spring-boot/rollback", reading: "Transaction rollback",
  },
] as const;
